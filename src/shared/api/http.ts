import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

import { toApiError } from './errors.ts';
import { expireSession, getToken } from './session.ts';

export const REQUEST_TIMEOUT_MS = 15_000;
export const MAX_GET_RETRIES = 2;
const RETRY_BASE_DELAY_MS = 300;
const RETRYABLE_STATUSES = new Set([502, 503, 504]);

interface RequestState {
  /** Signal the caller passed in, kept so cancelling it also stops later retries. */
  callerSignal?: AbortSignal;
  attempt: number;
  timedOut: boolean;
  timer?: ReturnType<typeof setTimeout>;
}
declare module 'axios' {
  interface AxiosRequestConfig {
    /** Bookkeeping that must survive a retry, which re-sends the same config. */
    requestState?: RequestState;
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Exponential backoff with jitter, so many clients recovering together do not retry in lockstep. */
export function backoffDelay(attempt: number, random = Math.random): number {
  return RETRY_BASE_DELAY_MS * 2 ** attempt * (0.5 + random() / 2);
}

function isRetryable(request: InternalAxiosRequestConfig, status: number | undefined): boolean {
  const idempotent = (request.method ?? 'get').toLowerCase() === 'get';
  // No status means the request never got an answer (network failure or our own timeout).
  const transient = status === undefined || RETRYABLE_STATUSES.has(status);
  return idempotent && transient;
}

function withTimeout(request: InternalAxiosRequestConfig, state: RequestState) {
  const controller = new AbortController();
  state.callerSignal ??= (request.signal as AbortSignal | undefined) ?? undefined;
  state.callerSignal?.addEventListener('abort', () => controller.abort());
  state.timer = setTimeout(() => {
    state.timedOut = true;
    controller.abort();
  }, REQUEST_TIMEOUT_MS);
  request.signal = controller.signal;
}

/**
 * Axios instance shared by every generated API class (they supply the base URL themselves). Cross-cutting HTTP behaviour lives here and only here:
 * bearer token, per-request timeout (AbortController), retry with backoff for idempotent GETs,
 * a single sign-out on 401 and normalization of every failure into an ApiError.
 */
export function createHttp(): AxiosInstance {
  const http = axios.create();

  http.interceptors.request.use((request) => {
    const state = (request.requestState ??= { attempt: 0, timedOut: false });
    clearTimeout(state.timer);
    state.timedOut = false;
    const token = getToken();
    if (token) request.headers.set('Authorization', `Bearer ${token}`);
    withTimeout(request, state);
    return request;
  });

  http.interceptors.response.use(
    (response) => {
      clearTimeout(response.config.requestState?.timer);
      return response;
    },
    async (error: unknown) => {
      const request = axios.isAxiosError(error) ? error.config : undefined;
      const state = request?.requestState;
      clearTimeout(state?.timer);

      const status = axios.isAxiosError(error) ? error.response?.status : undefined;
      const canceledByCaller = axios.isAxiosError(error) && error.code === 'ERR_CANCELED' && !state?.timedOut;

      if (request && state && !canceledByCaller && isRetryable(request, status) && state.attempt < MAX_GET_RETRIES) {
        await sleep(backoffDelay(state.attempt));
        state.attempt += 1;
        return http.request(request);
      }
      if (status === 401 && getToken()) expireSession();
      throw toApiError(error, state?.timedOut);
    },
  );

  return http;
}

export const http = createHttp();
