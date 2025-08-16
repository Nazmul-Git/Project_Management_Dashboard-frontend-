// src/types/task.ts

import { Project, ProjectResponse } from "./project";
import { User } from "./user";

export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'progress',
  DONE = 'done'
}

export enum TaskPriority {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low'
}

export interface TaskBase {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string; // Frontend uses string dates
  estimatedHours?: number;
  actualHours?: number;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  assignedTo?: string; // User ID as string
  priority?: TaskPriority;
  dueDate?: string; // Only string in DTO
  estimatedHours?: number;
  projectId: string; // Required for task creation
}

export interface UpdateTaskDto extends Partial<CreateTaskDto> {
  status?: TaskStatus;
  actualHours?: number;
}

export interface Task extends TaskBase {
  id: string;
  project: string | Project; // Can be ID or expanded Project
  assignedTo?: string | User; // Can be ID or expanded User
  createdBy?: string | User;
  lastUpdatedBy?: string | User;
  createdAt: string;
  updatedAt: string;
}

// For API responses with expanded relations
export interface TaskResponse extends TaskBase {
  id: string;
  project: string | ProjectResponse;
  assignedTo?: string | Response;
  createdBy?: string | Response;
  lastUpdatedBy?: string | Response;
  createdAt: string;
  updatedAt: string;
}

// For lists with minimal data
export interface TaskListItem {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  projectId: string;
  assignedTo?: {
    id: string;
    username: string;
  };
}

// Types for task dependencies
export interface TaskDependency {
  taskId: string;
  dependsOn: string[]; // Array of task IDs this task depends on
  blocks: string[]; // Array of task IDs this task blocks
}

// Types for task timeline view
export interface TaskTimelineItem extends TaskListItem {
  startDate: string;
  endDate: string;
  progress: number;
}