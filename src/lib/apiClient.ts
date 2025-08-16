// // src/lib/apiClient.ts
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// type RequestOptions = {
//   headers?: Record<string, string>;
//   params?: Record<string, string | number | boolean>;
//   signal?: AbortSignal;
// };

// type ErrorResponse = {
//   message: string;
//   statusCode: number;
//   errors?: Record<string, string>;
// };

// class ApiError extends Error {
//   status: number;
//   errors?: Record<string, string>;

//   constructor(message: string, status: number, errors?: Record<string, string>) {
//     super(message);
//     this.status = status;
//     this.errors = errors;
//     Object.setPrototypeOf(this, ApiError.prototype);
//   }
// }

// export const apiClient = {
//   async request<T>(method: string, endpoint: string, data?: any, options?: RequestOptions): Promise<T> {
//     const url = new URL(`${API_BASE_URL}${endpoint}`);

//     // Add query params if they exist
//     if (options?.params) {
//       Object.entries(options.params).forEach(([key, value]) => {
//         url.searchParams.append(key, String(value));
//       });
//     }

//     const headers = {
//       'Content-Type': 'application/json',
//       ...options?.headers,
//     };

//     // Add auth token if exists
//     const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
//     if (token) {
//       headers['Authorization'] = `Bearer ${token}`;
//     }

//     const config: RequestInit = {
//       method,
//       headers,
//       signal: options?.signal,
//     };

//     if (data) {
//       config.body = JSON.stringify(data);
//     }

//     const response = await fetch(url.toString(), config);

//     // Handle empty responses (like 204 No Content)
//     if (response.status === 204) {
//       return null as T;
//     }

//     const responseData = await response.json().catch(() => null);

//     if (!response.ok) {
//       const errorData = responseData as ErrorResponse;
//       throw new ApiError(
//         errorData?.message || 'Request failed',
//         response.status,
//         errorData?.errors
//       );
//     }

//     return responseData as T;
//   },

//   async get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
//     return this.request<T>('GET', endpoint, undefined, options);
//   },

//   async post<T>(endpoint: string, data: any, options?: RequestOptions): Promise<T> {
//     return this.request<T>('POST', endpoint, data, options);
//   },

//   async put<T>(endpoint: string, data: any, options?: RequestOptions): Promise<T> {
//     return this.request<T>('PUT', endpoint, data, options);
//   },

//   async patch<T>(endpoint: string, data: any, options?: RequestOptions): Promise<T> {
//     return this.request<T>('PATCH', endpoint, data, options);
//   },

//   async delete<T>(endpoint: string, options?: RequestOptions): Promise<T> {
//     return this.request<T>('DELETE', endpoint, undefined, options);
//   },

//   // Specialized methods
//   async uploadFile<T>(endpoint: string, file: File, fieldName = 'file'): Promise<T> {
//     const formData = new FormData();
//     formData.append(fieldName, file);

//     const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
//     const headers: Record<string, string> = {};

//     if (token) {
//       headers['Authorization'] = `Bearer ${token}`;
//     }

//     const response = await fetch(`${API_BASE_URL}${endpoint}`, {
//       method: 'POST',
//       headers,
//       body: formData,
//     });

//     if (!response.ok) {
//       const errorData = await response.json().catch(() => ({}));
//       throw new ApiError(
//         errorData.message || 'File upload failed',
//         response.status
//       );
//     }

//     return response.json();
//   },
// };

// // Utility function to handle API errors in components
// export const handleApiError = (error: unknown): string => {
//   if (error instanceof ApiError) {
//     if (error.errors) {
//       return Object.values(error.errors).join('\n');
//     }
//     return error.message;
//   }
//   return 'An unexpected error occurred';
// };