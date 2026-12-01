import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { authReducer } from '../features/auth/store/authSlice';
import { favouritesReducer } from '../features/favourites/store/favouritesSlice';
import { dummyJsonApi } from '../services/api/dummyJsonApi';
import { spaceflightApi } from '../services/api/spaceflightApi';

const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  [spaceflightApi.reducerPath]: spaceflightApi.reducer,
  [dummyJsonApi.reducerPath]: dummyJsonApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;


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

// Enables refetchOnFocus / refetchOnReconnect behaviours in RTK Query
setupListeners(store.dispatch);

export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
