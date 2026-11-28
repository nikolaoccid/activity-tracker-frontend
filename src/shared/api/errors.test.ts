import { AxiosError } from 'axios';
import { describe, expect, it } from 'vitest';

import { ApiError, toApiError } from './errors.ts';

const httpError = (status: number, data?: unknown) =>
  new AxiosError('x', 'ERR_BAD_REQUEST', undefined, null, {
    status,
    data,
    statusText: '',
    headers: {},
    config: { headers: {} } as never,
  });

describe('toApiError', () => {
  it.each([
    [401, 'unauthorized'],
    [403, 'forbidden'],
    [404, 'not-found'],
    [409, 'conflict'],
    [400, 'validation'],
    [500, 'server'],
    [418, 'unknown'],
  ] as const)('maps HTTP %i to %s', (status, kind) => {
    expect(toApiError(httpError(status))).toMatchObject({ kind, status });
  });

  it('reads a single or a list message from the backend body', () => {
    expect(toApiError(httpError(400, { message: 'bad' })).messages).toEqual(['bad']);
    expect(toApiError(httpError(400, { message: ['a', 'b'] })).messages).toEqual(['a', 'b']);
    expect(toApiError(httpError(400, '<html>')).messages).toEqual([]);
  });

  it('prefers the per-field details of the current backend error body', () => {
    const body = { code: 'VALIDATION_FAILED', message: 'Validation failed', details: ['name must not be empty'] };
    expect(toApiError(httpError(400, body)).messages).toEqual(['name must not be empty']);
  });

  it('tells network failures, timeouts and caller cancellation apart', () => {
    const noResponse = new AxiosError('x', 'ERR_NETWORK');
    expect(toApiError(noResponse).kind).toBe('network');
    expect(toApiError(noResponse, true).kind).toBe('timeout');
    expect(toApiError(new AxiosError('x', 'ERR_CANCELED')).kind).toBe('canceled');
  });

  it('wraps non-axios errors and passes an ApiError through untouched', () => {
    expect(toApiError(new Error('boom'))).toMatchObject({ kind: 'unknown', messages: ['boom'] });
    const existing = new ApiError('forbidden', []);
    expect(toApiError(existing)).toBe(existing);
  });

  it('offers a fallback message only when the server sent none', () => {
    expect(new ApiError('validation', ['a']).messagesOr('fallback')).toEqual(['a']);
    expect(new ApiError('network', []).messagesOr('fallback')).toEqual(['fallback']);
  });
});
