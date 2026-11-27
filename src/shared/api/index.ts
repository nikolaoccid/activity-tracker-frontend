/**
 * Public surface of the API module: the HTTP-bound generated client, the typed error, the session store and the
 * generated model types. Feature `api/` folders build their endpoints on this; nothing else talks to the backend.
 */
export { client } from './client.ts';
export type * from './codegen';
export { ApiError, type ApiErrorKind, isApiError } from './errors.ts';
export { queryRoots } from './query-roots.ts';
export { type Paginated, request } from './request.ts';
export { clearSession, getToken, onSessionExpired, readSession, saveSession } from './session.ts';
