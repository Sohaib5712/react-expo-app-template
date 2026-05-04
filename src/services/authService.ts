import { api } from './api';
import type { ApiResponse, AuthResponse } from '@/types/api';
import type { LoginInput, RegisterInput, ForgotPasswordInput } from '@/lib/validation';

export const authService = {
  login: (data: LoginInput) => api.post<ApiResponse<AuthResponse>>('/auth/login', data),

  register: (data: Omit<RegisterInput, 'confirmPassword'>) =>
    api.post<ApiResponse<AuthResponse>>('/auth/register', data),

  forgotPassword: (data: ForgotPasswordInput) =>
    api.post<ApiResponse<{ message: string }>>('/auth/forgot-password', data),

  logout: () => api.post<ApiResponse<null>>('/auth/logout'),

  me: () => api.get<ApiResponse<AuthResponse['user']>>('/auth/me'),
};
