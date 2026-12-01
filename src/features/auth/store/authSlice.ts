import { createSlice } from '@reduxjs/toolkit';
import type { AuthUser } from '../types';
import { login, logout, restoreSession } from './authThunks';

export type AuthStatus = 'restoring' | 'authenticated' | 'unauthenticated';

export type AuthState = {
  status: AuthStatus;
  /** Public profile only — tokens live in the Keychain, never in Redux. */
  user: AuthUser | null;
};

export const initialAuthState: AuthState = {
  status: 'restoring',
  user: null,
};

const signOut = (state: AuthState) => {
  state.status = 'unauthenticated';
  state.user = null;
};

const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuthState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(restoreSession.fulfilled, (state, { payload }) => {
        if (payload) {
          state.status = 'authenticated';
          state.user = payload;
        } else {
          signOut(state);
        }
      })
      .addCase(restoreSession.rejected, signOut)
      .addCase(login.fulfilled, (state, { payload }) => {
        state.status = 'authenticated';
        state.user = payload;
      })
      .addCase(logout.fulfilled, signOut)
      .addCase(logout.rejected, signOut);
  },
});

export const authReducer = authSlice.reducer;

type WithAuth = { auth: AuthState };
export const selectAuthStatus = (state: WithAuth) => state.auth.status;
export const selectCurrentUser = (state: WithAuth) => state.auth.user;
export const selectIsAuthenticated = (state: WithAuth) =>
  state.auth.status === 'authenticated';
