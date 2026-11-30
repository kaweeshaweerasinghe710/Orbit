import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

type ApiError = FetchBaseQueryError | SerializedError | undefined;

const isFetchBaseQueryError = (e: unknown): e is FetchBaseQueryError =>
  typeof e === 'object' && e !== null && 'status' in e;

const messageFromBody = (data: unknown): string | undefined => {
  if (typeof data === 'object' && data !== null && 'message' in data) {
    const { message } = data as { message: unknown };
    return typeof message === 'string' ? message : undefined;
  }
  return undefined;
};

/** Turns any RTK Query error into a short, user-facing message. */
export function getErrorMessage(error: ApiError): string {
  if (!error) {
    return 'Something went wrong. Please try again.';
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

  return error.message ?? 'Something went wrong. Please try again.';
}
