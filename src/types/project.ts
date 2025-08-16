// src/types/project.ts

import { User } from "./user";

export enum ProjectType {
  FRONTEND = 'frontend',
  BACKEND = 'backend',
  UI_UX = 'ui/ux'
}

export enum ProjectStatus {
  ACTIVE = 'active',
  ARCHIVED = 'archived',
  DELETED = 'deleted'
}

export interface ProjectBase {
  name: string;
  description?: string;
  type: ProjectType;
  status: ProjectStatus;
  createdAt: string;  // ISO date string
  updatedAt: string;  // ISO date string
}

export interface Project extends ProjectBase {
  id: string;
  createdBy: string | User;  // Can be ID or populated User
  members: Array<string | User>;  // Can be IDs or populated Users
}

// For API responses with expanded relations
export interface ProjectResponse {
  id: string;
  name: string;
  description?: string;
  type: ProjectType;
  status: ProjectStatus;
  createdBy: Response;
  members: Response[];
  createdAt: string;
  updatedAt: string;
}

// For minimal project data (e.g., lists)
export interface ProjectSummary {
  id: string;
  name: string;
  type: ProjectType;
  status: ProjectStatus;
  memberCount: number;
}

// For project creation
export interface CreateProjectDto {
  name: string;
  description?: string;
  type: ProjectType;
  members?: string[];  // Array of user IDs
}

// For project updates
export interface UpdateProjectDto {
  name?: string;
  description?: string;
  type?: ProjectType;
  status?: ProjectStatus;
  members?: {
    add?: string[];  // User IDs to add
    remove?: string[];  // User IDs to remove
  };
}

// Type guards
export function isProjectType(type: string): type is ProjectType {
  return Object.values(ProjectType).includes(type as ProjectType);
}

export function isProjectStatus(status: string): status is ProjectStatus {
  return Object.values(ProjectStatus).includes(status as ProjectStatus);
}


// Utility types for frontend state management
export interface ProjectState {
  currentProject: ProjectResponse | null;
  userProjects: ProjectSummary[];
  loading: boolean;
  error: string | null;
}

// For project member management
export interface ProjectMember {
  userId: string;
  role: 'member' | 'manager';
  joinedAt: string;
}