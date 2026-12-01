import { isAnyOf } from '@reduxjs/toolkit';
import type { AppStartListening } from '../../../store/listenerMiddleware';
import { login, logout, restoreSession } from '../../auth/store/authThunks';
import { favouritesStorage } from '../services/favouritesStorage';
import {
  favouriteRemoved,
  favouritesCleared,
  favouritesHydrated,
  favouriteToggled,
  selectAllFavourites,
} from './favouritesSlice';

// Waits for a burst of taps to settle before writing to storage
export const SAVE_DEBOUNCE_MS = 300;

export function registerFavouritesListeners(startListening: AppStartListening) {
  //  Load the signed-in user's favourites 
  startListening({
    matcher: isAnyOf(login.fulfilled, restoreSession.fulfilled),
    effect: async (_action, api) => {
      const user = api.getState().auth.user;
      if (!user) {
        return;
      }
      try {
        const saved = await favouritesStorage.load(user.id);
        api.dispatch(favouritesHydrated(saved));
      } catch {
        // Storage unavailable: start with an empty list rather than crash.
      }
    },
  });

  // Signing out hides the previous user's favourites.
  startListening({
    matcher: isAnyOf(logout.fulfilled, logout.rejected),
    effect: (_action, api) => {
      api.dispatch(favouritesCleared());
    },
  });

  // Persist after every change (debounced; the latest change wins).
  startListening({
    matcher: isAnyOf(favouriteToggled, favouriteRemoved, favouritesHydrated),
    effect: async (_action, api) => {
      api.cancelActiveListeners();
      await api.delay(SAVE_DEBOUNCE_MS);

      const state = api.getState();
      if (!state.auth.user) {
        return;
      }
      await favouritesStorage.save(state.auth.user.id, selectAllFavourites(state));
    },
  });
}
