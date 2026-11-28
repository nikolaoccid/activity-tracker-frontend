import { isAxiosError } from 'axios';

export type ApiErrorKind =
  | 'network'
  | 'timeout'
  | 'canceled'
  | 'unauthorized'
  | 'forbidden'
  | 'not-found'
  | 'conflict'
  | 'validation'
  | 'server'
  | 'unknown';

/** The only error type that leaves the API module. UI code switches on `kind`, never on axios internals. */
export class ApiError extends Error {
  constructor(
    readonly kind: ApiErrorKind,
    readonly messages: string[],
    readonly status?: number,
  ) {
    super(messages[0] ?? kind);
    this.name = 'ApiError';
  }

  /** Server-provided messages when there are any, otherwise `fallback`. */
  messagesOr(fallback: string): string[] {
    return this.messages.length > 0 ? this.messages : [fallback];
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

function kindForStatus(status: number): ApiErrorKind {
  if (status === 401) return 'unauthorized';
  if (status === 403) return 'forbidden';
  if (status === 404) return 'not-found';
  if (status === 409) return 'conflict';
  if (status === 400 || status === 422) return 'validation';
  return status >= 500 ? 'server' : 'unknown';
}

/**
 * The backend answers errors as `{ code, message, details?, requestId }`; validation failures list each problem in
 * `details`. Older servers sent `{ statusCode, message: string | string[] }`, which this still reads.
 */
function serverMessages(data: unknown): string[] {
  if (typeof data !== 'object' || data === null) return [];
  const { message, details } = data as { message?: unknown; details?: unknown };
  const detailMessages = [details].flat().filter((m): m is string => typeof m === 'string');
  if (detailMessages.length > 0) return detailMessages;
  return [message].flat().filter((m): m is string => typeof m === 'string');
}

/** Normalizes anything thrown by a request into an {@link ApiError}. */
export function toApiError(error: unknown, timedOut = false): ApiError {
  if (error instanceof ApiError) return error;
  if (isAxiosError(error)) {
    if (error.response) {
      const { status, data } = error.response;
      return new ApiError(kindForStatus(status), serverMessages(data), status);
    }
    if (timedOut) return new ApiError('timeout', []);
    if (error.code === 'ERR_CANCELED') return new ApiError('canceled', []);
    return new ApiError('network', []);
  }
  return new ApiError('unknown', error instanceof Error ? [error.message] : []);
}
