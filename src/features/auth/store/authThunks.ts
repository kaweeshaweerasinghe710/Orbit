import { createAsyncThunk } from '@reduxjs/toolkit';
import { dummyJsonApi } from '../../../services/api/dummyJsonApi';
import { getErrorMessage, isAuthError } from '../../../services/api/errors';
import { authApi } from '../api/authApi';
import { StoredSession, tokenStorage } from '../services/tokenStorage';
import { AuthUser, LoginRequest, toAuthUser } from '../types';

/**
 * Logs in, stores the tokens in the Keychain, then returns the profile.
 * The session counts only once the token is safely stored.
 */
export const login = createAsyncThunk<
  AuthUser,
  LoginRequest,
  { rejectValue: string }
>('auth/login', async (credentials, { dispatch, rejectWithValue }) => {
  try {
    const response = await dispatch(
      authApi.endpoints.login.initiate(credentials),
    ).unwrap();
    const user = toAuthUser(response);
    await tokenStorage.save({
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
      user,
    });
    return user;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

/**
 * Runs on app start. Validates the stored token with /auth/me; if it has
 * expired, tries the refresh token once. When offline, it falls back to the
 * cached profile so the app still opens signed-in.
 * Resolves to the user, or null when there is no valid session.
 */
export const restoreSession = createAsyncThunk<AuthUser | null>(
  'auth/restoreSession',
  async (_, { dispatch }) => {
    const fetchProfile = (accessToken: string) =>
      dispatch(
        authApi.endpoints.me.initiate(accessToken, {
          subscribe: false,
          forceRefetch: true,
        }),
      ).unwrap();

    const session = await tokenStorage.load();
    if (!session) {
      return null;
    }

    try {
      return toAuthUser(await fetchProfile(session.accessToken));
    } catch (error) {
      if (!isAuthError(error)) {
        return session.user; // Network problem: trust the cached session.
      }
    }

    try {
      const tokens = await dispatch(
        authApi.endpoints.refresh.initiate(session.refreshToken),
      ).unwrap();
      const user = toAuthUser(await fetchProfile(tokens.accessToken));
      const refreshed: StoredSession = { ...tokens, user };
      await tokenStorage.save(refreshed);
      return user;
    } catch (error) {
      if (!isAuthError(error)) {
        return session.user;
      }
      await tokenStorage.clear();
      return null;
    }
  },
);

/** Clears the Keychain and cached auth requests. Never fails. */
export const logout = createAsyncThunk('auth/logout', async (_, { dispatch }) => {
  try {
    await tokenStorage.clear();
  } finally {
    dispatch(dummyJsonApi.util.resetApiState());
  }
});
