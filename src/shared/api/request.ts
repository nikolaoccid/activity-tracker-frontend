import { AxiosPromise } from 'axios';

import { toApiError } from './errors.ts';

/** Page envelope returned by every paginated list endpoint. */
export interface Paginated<T> {
  items: T[];
  meta: { totalItems: number; itemCount: number; itemsPerPage: number; totalPages: number; currentPage: number };
}

/**
 * Unwraps an axios response to its body and fixes its type.
 *
 * The generated client types most responses as `void` because the backend's OpenAPI document does not describe
 * them yet. This is the single place where the body type is asserted; feature `api/` modules pass the model type
 * they know the endpoint returns, so no `any` leaks into screens.
 */
export async function request<T>(call: AxiosPromise<unknown>): Promise<T> {
  try {
    return (await call).data as T;
  } catch (error) {
    throw toApiError(error);
  }
}
