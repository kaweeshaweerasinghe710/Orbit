import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AuthState } from '../../auth/store/authSlice';

export type ProfileState = {
  displayName: string | null;
};

export const initialProfileState: ProfileState = { displayName: null };

const profileSlice = createSlice({
  name: 'profile',
  initialState: initialProfileState,
  reducers: {
    displayNameHydrated(state, action: PayloadAction<string | null>) {
      state.displayName = action.payload;
    },
    displayNameChanged: {
      reducer(state, action: PayloadAction<string | null>) {
        state.displayName = action.payload;
      },
      prepare(name: string | null) {
        const trimmed = name?.trim();
        return { payload: trimmed ? trimmed : null };
      },
    },
    profileCleared() {
      return initialProfileState;
    },
  },
});

export const { displayNameHydrated, displayNameChanged, profileCleared } =
  profileSlice.actions;
export const profileReducer = profileSlice.reducer;

type WithProfile = { profile: ProfileState; auth: AuthState };

export const selectDisplayName = (state: WithProfile) => state.profile.displayName;

export const selectGreetingName = (state: WithProfile) =>
  state.profile.displayName ?? state.auth.user?.firstName ?? '';
