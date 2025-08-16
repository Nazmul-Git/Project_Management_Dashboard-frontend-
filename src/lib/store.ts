// src/app/store.ts
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import  authReducer  from './features/auth/authSlice';
import { authApi } from './services/authApi';
import { projectApi } from './services/projectApi';
import { taskApi } from './services/taskApi';

export const makeStore = () => {
  const store = configureStore({
    reducer: {
      // Slice reducers
      auth: authReducer,
      
      // API reducers
      [authApi.reducerPath]: authApi.reducer,
      [projectApi.reducerPath]: projectApi.reducer,
      [taskApi.reducerPath]: taskApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: ['auth/login/fulfilled'],
          ignoredPaths: ['auth.user', 'auth.token'],
        },
      }).concat(
        authApi.middleware,
        projectApi.middleware,
        taskApi.middleware
      ),
    devTools: process.env.NODE_ENV !== 'production',
  });

  // Enable refetchOnFocus/refetchOnReconnect behaviors
  setupListeners(store.dispatch);

  return store;
};

// Infer the types from the store
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];