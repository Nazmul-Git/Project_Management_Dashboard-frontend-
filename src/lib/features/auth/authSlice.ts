// src/lib/features/auth/authSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserRole } from '../../../types/user';

import type { User } from '../../../types/user';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

// Type guard for UserRole validation
function isUserRole(role: string): role is UserRole {
  return ['admin', 'manager', 'member'].includes(role);
}

// Strongly typed user validation
function isValidUser(user: unknown): user is User {
  if (!user || typeof user !== 'object') return false;
  
  const potentialUser = user as Record<string, unknown>;
  
  return (
    typeof potentialUser.id === 'string' &&
    typeof potentialUser.username === 'string' &&
    typeof potentialUser.email === 'string' &&
    typeof potentialUser.role === 'string' &&
    isUserRole(potentialUser.role) &&
    typeof potentialUser.createdAt === 'string' &&
    typeof potentialUser.updatedAt === 'string' &&
    (!potentialUser.professionRoleType || 
     typeof potentialUser.professionRoleType === 'string')
  );
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{
        user?: User | null;
        token?: string | null;
      }>
    ) => {
      if (action.payload.user !== undefined) {
        if (action.payload.user && !isValidUser(action.payload.user)) {
          console.error('Invalid user data received');
          state.error = 'Invalid user data';
          return;
        }
        state.user = action.payload.user;
      }
      if (action.payload.token !== undefined) {
        state.token = action.payload.token;
      }
      state.error = null;
    },
    clearCredentials: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

// Selectors
export const selectCurrentUser = (state: { auth: AuthState }) => state.auth.user;
export const selectCurrentToken = (state: { auth: AuthState }) => state.auth.token;
export const selectIsLoading = (state: { auth: AuthState }) => state.auth.isLoading;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;
export const selectIsAuthenticated = (state: { auth: AuthState }) => 
  !!state.auth.user && !!state.auth.token;

// Actions
export const { setCredentials, clearCredentials, setLoading, setError } = authSlice.actions;

// Reducer
export default authSlice.reducer;