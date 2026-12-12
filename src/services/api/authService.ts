// ============================================================================
// AUTH SERVICE — API calls to SET 3 FastAPI authentication endpoints
// ============================================================================

import { apiClient } from './axiosInstance';
import { API_ROUTES } from '@/constants/apiRoutes';
import {
  AuthTokens,
  UserAccount,
  LoginPayload,
  RegisterPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  ApiResponse,
} from '@/types/api.types';

export const authService = {
  /**
   * POST /api/auth/login
   * Returns JWT access + refresh tokens.
   */
  login: async (payload: LoginPayload): Promise<AuthTokens> => {
    const res = await apiClient.post<ApiResponse<AuthTokens>>(
      API_ROUTES.AUTH.LOGIN,
      payload
    );
    return res.data.data;
  },

  /**
   * POST /api/auth/register
   * Creates MSME exporter account and returns tokens.
   */
  register: async (payload: RegisterPayload): Promise<AuthTokens> => {
    const res = await apiClient.post<ApiResponse<AuthTokens>>(
      API_ROUTES.AUTH.REGISTER,
      payload
    );
    return res.data.data;
  },

  /**
   * POST /api/auth/refresh
   * Exchanges refresh_token for a new access_token.
   */
  refresh: async (refreshToken: string): Promise<AuthTokens> => {
    const res = await apiClient.post<ApiResponse<AuthTokens>>(
      API_ROUTES.AUTH.REFRESH,
      { refresh_token: refreshToken }
    );
    return res.data.data;
  },

  /**
   * GET /api/auth/me
   * Returns the currently authenticated user.
   */
  getMe: async (): Promise<UserAccount> => {
    const res = await apiClient.get<ApiResponse<UserAccount>>(
      API_ROUTES.AUTH.ME
    );
    return res.data.data;
  },

  /**
   * POST /api/auth/forgot-password
   * Sends a password reset email link.
   */
  forgotPassword: async (payload: ForgotPasswordPayload): Promise<{ message: string }> => {
    const res = await apiClient.post<ApiResponse<{ message: string }>>(
      '/auth/forgot-password',
      payload
    );
    return res.data.data;
  },

  /**
   * POST /api/auth/reset-password
   * Resets user password with the token from email.
   */
  resetPassword: async (payload: ResetPasswordPayload): Promise<{ message: string }> => {
    const res = await apiClient.post<ApiResponse<{ message: string }>>(
      '/auth/reset-password',
      payload
    );
    return res.data.data;
  },
};
