import { isAnyOf } from '@reduxjs/toolkit';
import type { AppStartListening } from '../../../store/listenerMiddleware';
import { login, logout, restoreSession } from '../../auth/store/authThunks';
import { displayNameStorage } from '../services/displayNameStorage';
import { displayNameChanged, displayNameHydrated, profileCleared } from './profileSlice';

export function registerProfileListeners(startListening: AppStartListening) {
  // Load the signed-in user's display name.
  startListening({
    matcher: isAnyOf(login.fulfilled, restoreSession.fulfilled),
    effect: async (_action, api) => {
      const user = api.getState().auth.user;
      if (!user) {
        return;
      }
      try {
        api.dispatch(displayNameHydrated(await displayNameStorage.load(user.id)));
      } catch {
        // Storage unavailable: fall back to the account name.
      }
    },
  });

  // Signing out must not show the previous user's nickname.
  startListening({
    matcher: isAnyOf(logout.fulfilled, logout.rejected),
    effect: (_action, api) => {
      api.dispatch(profileCleared());
    },
  });

  // Persist when the user changes it.
  startListening({
    actionCreator: displayNameChanged,
    effect: async (action, api) => {
      const user = api.getState().auth.user;
      if (user) {
        await displayNameStorage.save(user.id, action.payload);
      }
    },
  });
}
