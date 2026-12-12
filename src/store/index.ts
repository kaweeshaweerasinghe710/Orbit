import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { authReducer } from '../features/auth/store/authSlice';
import { registerFavouritesListeners } from '../features/favourites/store/favouritesListeners';
import { favouritesReducer } from '../features/favourites/store/favouritesSlice';
import { registerProfileListeners } from '../features/profile/store/profileListeners';
import { profileReducer } from '../features/profile/store/profileSlice';
import { dummyJsonApi } from '../services/api/dummyJsonApi';
import { spaceflightApi } from '../services/api/spaceflightApi';
import { listenerMiddleware, startAppListening } from './listenerMiddleware';

const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  profile: profileReducer,
  [spaceflightApi.reducerPath]: spaceflightApi.reducer,
  [dummyJsonApi.reducerPath]: dummyJsonApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;


export function setupStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware()
        // Listeners go first so they see every action, per the RTK docs
        .prepend(listenerMiddleware.middleware)
        .concat(spaceflightApi.middleware, dummyJsonApi.middleware),
  });
}

// Feature side effects registered once for the app's lifetime
registerFavouritesListeners(startAppListening);
registerProfileListeners(startAppListening);

export const store = setupStore();

// Enables refetchOnFocus / refetchOnReconnect behaviours in RTK Query
setupListeners(store.dispatch);

export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
