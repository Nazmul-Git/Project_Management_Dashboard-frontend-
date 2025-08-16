// src/types/user.ts

export type UserRole = 'admin' | 'manager' | 'member';
export type ProfessionType = 'frontend' | 'backend' | 'ui/ux' | 'devops' | 'qa';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  professionRoleType?: ProfessionType;
  createdAt: string;  
  updatedAt: string;  
  lastActiveAt?: string;  // Added for presence tracking
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn?: number;  // Added for token expiration handling
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export interface RegisterUserDto {
  username: string;
  email: string;
  password: string;
  role?: UserRole;
  professionRoleType?: ProfessionType;
  rememberMe?: boolean;  // Added for persistent sessions
}

export interface LoginUserDto {
  email: string;
  password: string;
  rememberMe?: boolean;  // Added for persistent sessions
}

export interface UpdateUserDto {
  username?: string;
  email?: string;
  currentPassword?: string;
  newPassword?: string;
  professionRoleType?: ProfessionType;
  avatar?: string;  // Added for profile pictures
}

// Utility types for frontend state management
export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

export interface ApiUser {
  id: string | number;
  username: string;
  email: string;
  role: string; // More permissive type for API responses
  professionRoleType?: string | null;
  createdAt: string;
  updatedAt: string;
  lastActiveAt?: string | null;
}

// Type guards
export function isUserRole(role: string): role is UserRole {
  return ['admin', 'manager', 'member'].includes(role);
}

export function isProfessionType(type: string): type is ProfessionType {
  return ['frontend', 'backend', 'ui/ux', 'devops', 'qa'].includes(type);
}