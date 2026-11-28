import { AxiosError, AxiosHeaders, InternalAxiosRequestConfig } from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ApiError } from './errors.ts';
import { backoffDelay, createHttp, MAX_GET_RETRIES, REQUEST_TIMEOUT_MS } from './http.ts';
import { onSessionExpired, readSession, saveSession } from './session.ts';

type Reply = { status: number; data?: unknown } | 'network-error' | 'hang';

/** Axios instance whose transport plays back `replies` in order and records every request it saw. */
function fakeHttp(replies: Reply[]) {
  const http = createHttp();
  const seen: InternalAxiosRequestConfig[] = [];
  http.defaults.adapter = (config: InternalAxiosRequestConfig) => {
    seen.push(config);
    const reply = replies[Math.min(seen.length - 1, replies.length - 1)];
    if (reply === 'hang') {
      return new Promise((_, reject) =>
        (config.signal as AbortSignal).addEventListener('abort', () =>
          reject(new AxiosError('canceled', 'ERR_CANCELED', config)),
        ),
      );
    }
    if (reply === 'network-error') return Promise.reject(new AxiosError('Network Error', 'ERR_NETWORK', config));
    const response = { status: reply.status, data: reply.data, statusText: '', headers: {}, config };
    return reply.status < 400
      ? Promise.resolve(response)
      : Promise.reject(new AxiosError('failed', 'ERR_BAD_RESPONSE', config, null, response));
  };
  return { http, seen };
}

describe('http layer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('sends the stored token as a bearer header', async () => {
    saveSession('jwt-1');
    const { http, seen } = fakeHttp([{ status: 200, data: 'ok' }]);
    await http.get('/me');
    expect(AxiosHeaders.from(seen[0].headers).get('Authorization')).toBe('Bearer jwt-1');
  });

  it('sends no Authorization header when signed out', async () => {
    const { http, seen } = fakeHttp([{ status: 200 }]);
    await http.get('/me');
    expect(AxiosHeaders.from(seen[0].headers).get('Authorization')).toBeFalsy();
  });

  it('turns backend error bodies into an ApiError with every message', async () => {
    const { http } = fakeHttp([{ status: 400, data: { statusCode: 400, message: ['a is required', 'b is invalid'] } }]);
    const error = await http.post('/x').catch((e) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ kind: 'validation', status: 400, messages: ['a is required', 'b is invalid'] });
  });

  it('retries an idempotent GET after a server hiccup and returns the later success', async () => {
    const { http, seen } = fakeHttp([{ status: 503 }, { status: 200, data: 'ok' }]);
    const promise = http.get('/x');
    await vi.runAllTimersAsync();
    expect((await promise).data).toBe('ok');
    expect(seen).toHaveLength(2);
  });

  it('gives up after the retry budget and reports a server error', async () => {
    const { http, seen } = fakeHttp([{ status: 502 }]);
    const promise = http.get('/x').catch((e) => e);
    await vi.runAllTimersAsync();
    expect(await promise).toMatchObject({ kind: 'server', status: 502 });
    expect(seen).toHaveLength(1 + MAX_GET_RETRIES);
  });

  it('never retries a POST, even on a network error', async () => {
    const { http, seen } = fakeHttp(['network-error']);
    const promise = http.post('/x').catch((e) => e);
    await vi.runAllTimersAsync();
    expect(await promise).toMatchObject({ kind: 'network' });
    expect(seen).toHaveLength(1);
  });

  it('does not retry client errors', async () => {
    const { http, seen } = fakeHttp([{ status: 404 }]);
    expect(await http.get('/x').catch((e) => e)).toMatchObject({ kind: 'not-found' });
    expect(seen).toHaveLength(1);
  });

  it('aborts a request that exceeds the timeout and reports it as a timeout', async () => {
    const { http, seen } = fakeHttp(['hang']);
    const promise = http.post('/x').catch((e) => e);
    await vi.advanceTimersByTimeAsync(REQUEST_TIMEOUT_MS + 1);
    expect(await promise).toMatchObject({ kind: 'timeout' });
    expect(seen[0].signal?.aborted).toBe(true);
  });

  describe('401 handling', () => {
    it('clears the session and notifies once, however many requests fail together', async () => {
      saveSession('stale');
      const expired = vi.fn();
      const off = onSessionExpired(expired);
      const { http } = fakeHttp([{ status: 401 }]);

      const results = await Promise.all(
        [http.get('/a'), http.get('/b'), http.post('/c')].map((p) => p.catch((e) => e)),
      );
      await vi.runAllTimersAsync();

      expect(results.every((e) => e.kind === 'unauthorized')).toBe(true);
      expect(expired).toHaveBeenCalledTimes(1);
      expect(readSession()).toBeNull();
      off();
    });

    it('does not sign out when there was no session (a failed login is just an error)', async () => {
      const expired = vi.fn();
      const off = onSessionExpired(expired);
      const { http } = fakeHttp([{ status: 401 }]);
      await http.post('/auth/login').catch(() => undefined);
      expect(expired).not.toHaveBeenCalled();
      off();
    });
  });
});

describe('backoffDelay', () => {
  it('doubles with each attempt and stays within the jitter window', () => {
    expect(backoffDelay(0, () => 0)).toBe(150);
    expect(backoffDelay(0, () => 1)).toBe(300);
    expect(backoffDelay(2, () => 1)).toBe(1200);
  });
});
