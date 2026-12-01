import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

type ApiError = unknown;

const FALLBACK = 'Something went wrong. Please try again.';

const isFetchBaseQueryError = (e: unknown): e is FetchBaseQueryError =>
  typeof e === 'object' && e !== null && 'status' in e;

const messageFromBody = (data: unknown): string | undefined => {
  if (typeof data === 'object' && data !== null && 'message' in data) {
    const { message } = data as { message: unknown };
    return typeof message === 'string' ? message : undefined;
  }
  return undefined;
};

/** Turns any API/thunk error into a short, user-facing message. */
export function getErrorMessage(error: ApiError): string {
  if (!error) {
    return FALLBACK;
  }

  if (isFetchBaseQueryError(error)) {
    switch (error.status) {
      case 'FETCH_ERROR':
        return 'No internet connection. Check your network and try again.';
      case 'TIMEOUT_ERROR':
        return 'The request timed out. Please try again.';
      case 'PARSING_ERROR':
        return 'The server sent an unexpected response.';
      case 'CUSTOM_ERROR':
        return error.error;
      default:
        if (error.status === 404) {
          return messageFromBody(error.data) ?? 'Not found.';
        }
        if (error.status >= 500) {
          return 'The server is having trouble. Please try again later.';
        }
        return messageFromBody(error.data) ?? `Request failed (${error.status}).`;
    }
  }

  return messageFromBody(error) ?? FALLBACK;
}

//True when the server rejected the credentials/token (401/403)
export const isAuthError = (error: unknown): boolean =>
  isFetchBaseQueryError(error) &&
  (error.status === 401 || error.status === 403);

// True when the requested resource does not exist (404)
export const isNotFoundError = (error: unknown): boolean =>
  isFetchBaseQueryError(error) && error.status === 404;

