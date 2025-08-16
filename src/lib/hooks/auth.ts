// src/hooks/useAuth.ts
import { useEffect, useCallback, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/hooks';
import {
  useRegisterMutation,
  useLoginMutation,
  useGetCurrentUserQuery,
  useLogoutMutation,
} from '../services/authApi';
import {
  setCredentials,
  clearCredentials,
  setLoading,
  setError
} from '../features/auth/authSlice';
import type {
  User,
  RegisterUserDto,
  LoginUserDto,
  UserRole,
  ProfessionType
} from '../../types/user';
import {
  isUserRole,
  isProfessionType
} from '../../types/user';
import type { ApiUser } from '../../types/user';

const mapApiUserToUser = (data: ApiUser): User => {
  if (!data) throw new Error('Invalid user data');

  const role = data.role;
  const professionRoleType = data.professionRoleType;

  return {
    id: String(data.id),
    username: String(data.username),
    email: String(data.email),
    role: isUserRole(role) ? role : 'member',
    professionRoleType: professionRoleType && isProfessionType(professionRoleType) 
      ? professionRoleType 
      : undefined,
    createdAt: String(data.createdAt),
    updatedAt: String(data.updatedAt),
    lastActiveAt: data.lastActiveAt ? String(data.lastActiveAt) : undefined,
  };
};


const getErrorMessage = (error: unknown): string => {
  if (typeof error === 'object' && error !== null) {
    if ('data' in error && typeof error.data === 'object' && error.data !== null) {
      return 'message' in error.data ? String(error.data.message) : 'An error occurred';
    }
    if ('error' in error) return String(error.error);
  }
  return 'An unexpected error occurred';
};

const tokenStorage = {
  get: () => sessionStorage.getItem('accessToken') || localStorage.getItem('accessToken'),
  set: (token: string, remember: boolean) =>
    remember ? localStorage.setItem('accessToken', token) : sessionStorage.setItem('accessToken', token),
  clear: () => {
    localStorage.removeItem('accessToken');
    sessionStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    sessionStorage.removeItem('refreshToken');
  },
  setRefreshToken: (token: string, remember: boolean) =>
    remember ? localStorage.setItem('refreshToken', token) : sessionStorage.setItem('refreshToken', token),
  getRefreshToken: () => sessionStorage.getItem('refreshToken') || localStorage.getItem('refreshToken')
};

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isLoading: authLoading, error: authError } = useAppSelector((state) => state.auth);

  const [register, {
    isLoading: isRegistering,
    error: registerError,
    reset: resetRegister
  }] = useRegisterMutation();

  const [login, {
    isLoading: isLoggingIn,
    error: loginError,
    reset: resetLogin
  }] = useLoginMutation();

  const [logoutApi] = useLogoutMutation();

  const {
    data: currentUser,
    isLoading: isFetchingUser,
    error: userError,
    refetch: refetchUser
  } = useGetCurrentUserQuery(undefined, {
    skip: !token,
  });

  const isLoading = useMemo(
    () => authLoading || isRegistering || isLoggingIn || isFetchingUser,
    [authLoading, isRegistering, isLoggingIn, isFetchingUser]
  );

  const error = useMemo(() => {
    if (authError) return authError;
    if (registerError) return getErrorMessage(registerError);
    if (loginError) return getErrorMessage(loginError);
    if (userError) return getErrorMessage(userError);
    return null;
  }, [authError, registerError, loginError, userError]);

  // Initialize auth state from storage
  useEffect(() => {
    if (!token) {
      const storedToken = tokenStorage.get();
      if (storedToken) {
        dispatch(setCredentials({
          token: storedToken,
          user: null
        }));
      }
    }
  }, [token, dispatch]);

  // Sync user data when currentUser changes
  useEffect(() => {
    if (currentUser && token) {
      const validatedUser = mapApiUserToUser(currentUser);
      dispatch(setCredentials({
        user: validatedUser,
        token
      }));
    }
  }, [currentUser, token, dispatch]);

  const handleRegister = useCallback(async (values: RegisterUserDto) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const { ...registrationData } = values;
      await register(registrationData).unwrap();

      return { success: true };
    } catch (err) {
      dispatch(setError(getErrorMessage(err)));
      throw err;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, register]);

  const handleLogin = useCallback(async (values: LoginUserDto) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const response = await login(values).unwrap();
      const validatedUser = mapApiUserToUser(response.user);

      dispatch(setCredentials({
        user: validatedUser,
        token: response.tokens.accessToken
      }));

      tokenStorage.set(response.tokens.accessToken, !!values.rememberMe);
      tokenStorage.setRefreshToken(response.tokens.refreshToken, !!values.rememberMe);

      return response;
    } catch (err) {
      dispatch(setError(getErrorMessage(err)));
      throw err;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, login]);

  const handleLogout = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      try {
        await logoutApi().unwrap();
      } catch (err) {
        console.error('Logout API error:', getErrorMessage(err));
      }
      dispatch(clearCredentials());
      tokenStorage.clear();
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, logoutApi]);

  const clearAuthErrors = useCallback(() => {
    dispatch(setError(null));
    resetRegister();
    resetLogin();
  }, [dispatch, resetRegister, resetLogin]);

  return {
    user,
    token,
    isLoading,
    error,
    isAuthenticated: !!user && !!token,
    register: handleRegister,
    login: handleLogin,
    logout: handleLogout,
    refetchUser,
    clearErrors: clearAuthErrors,
    userRole: user?.role as UserRole,
    professionType: user?.professionRoleType as ProfessionType | undefined,
  };
};
