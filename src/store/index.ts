import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { dummyJsonApi } from '../services/api/dummyJsonApi';
import { spaceflightApi } from '../services/api/spaceflightApi';

/** Feature slices (auth, favourites, settings) are registered here as they are built. */
const rootReducer = combineReducers({
  [spaceflightApi.reducerPath]: spaceflightApi.reducer,
  [dummyJsonApi.reducerPath]: dummyJsonApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

/**
 * Store factory: the app uses one instance, while tests create a fresh,
 * optionally pre-populated store per test.
 */
export function setupStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware().concat(
        spaceflightApi.middleware,
        dummyJsonApi.middleware,
      ),
  });
}

export const store = setupStore();

// Enables refetchOnFocus / refetchOnReconnect behaviours in RTK Query.
setupListeners(store.dispatch);

export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
