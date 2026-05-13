export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface AppError extends Error {
  statusCode: number;
  isOperational: boolean;
}
