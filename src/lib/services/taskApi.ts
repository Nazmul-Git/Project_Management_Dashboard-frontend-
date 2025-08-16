import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Task, TaskStatus } from '@/types/task';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const taskApi = createApi({
  reducerPath: 'taskApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: `${API_BASE_URL}/api/projects`,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    }
  }),
  tagTypes: ['Tasks'],
  endpoints: (builder) => ({
    getTasks: builder.query<Task[], string>({
      query: (projectId) => `/${projectId}/tasks`,
      providesTags: (result, _error, projectId) =>
        result 
          ? [
              ...result.map(({ id }) => ({ type: 'Tasks' as const, id })),
              { type: 'Tasks', id: `PROJECT-${projectId}` }
            ]
          : [{ type: 'Tasks', id: `PROJECT-${projectId}` }],
    }),
    getTask: builder.query<Task, { projectId: string; taskId: string }>({
      query: ({ projectId, taskId }) => `/${projectId}/tasks/${taskId}`,
      providesTags: (_result, _error, { taskId }) => [{ type: 'Tasks', id: taskId }],
    }),
    createTask: builder.mutation<Task, { projectId: string; task: Partial<Task> }>({
      query: ({ projectId, task }) => ({
        url: `/${projectId}/tasks`,
        method: 'POST',
        body: task,
      }),
      invalidatesTags: (_result, _error, { projectId }) => [
        { type: 'Tasks', id: `PROJECT-${projectId}` }
      ],
    }),
    updateTask: builder.mutation<Task, { 
      projectId: string; 
      taskId: string; 
      changes: Partial<Task> 
    }>({
      query: ({ projectId, taskId, changes }) => ({
        url: `/${projectId}/tasks/${taskId}`,
        method: 'PUT',
        body: changes,
      }),
      invalidatesTags: (_result, _error, { taskId }) => [{ type: 'Tasks', id: taskId }],
    }),
    updateTaskStatus: builder.mutation<Task, {
      projectId: string;
      taskId: string;
      status: TaskStatus;
    }>({
      query: ({ projectId, taskId, status }) => ({
        url: `/${projectId}/tasks/${taskId}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: (_result, _error, { taskId }) => [{ type: 'Tasks', id: taskId }],
    }),
    deleteTask: builder.mutation<void, { projectId: string; taskId: string }>({
      query: ({ projectId, taskId }) => ({
        url: `/${projectId}/tasks/${taskId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, { taskId }) => [{ type: 'Tasks', id: taskId }],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useGetTaskQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useUpdateTaskStatusMutation,
  useDeleteTaskMutation,
} = taskApi;