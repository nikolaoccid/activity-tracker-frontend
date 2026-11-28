import { AxiosPromise } from 'axios';

import { toApiError } from './errors.ts';

/**
 * Unwraps an axios response to its body, typed by the generated client (the backend's OpenAPI document describes
 * every response), and turns any failure into an {@link ApiError}.
 *
 * The one exception is an endpoint documented as a bare `object`: callers pass the type they know it returns.
 */
export async function request<T = unknown>(call: AxiosPromise<T>): Promise<T> {
  try {
    return (await call).data;
  } catch (error) {
    throw toApiError(error);
  }
}
