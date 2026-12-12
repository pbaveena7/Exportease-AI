import { apiClient } from './axiosInstance';
import { API_ROUTES } from '@/constants/apiRoutes';
import {
  AuthTokens,
  UserAccount,
  MSMEProfileDTO,
  ExportProjectDTO,
  LoginPayload,
  RegisterPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  ApiResponse,
} from '@/types/api.types';

// ── Auth Endpoints ─────────────────────────────────────────────────────────
export const authApi = {
  login: async (credentials: LoginPayload): Promise<AuthTokens> => {
    const res = await apiClient.post<ApiResponse<AuthTokens>>(API_ROUTES.AUTH.LOGIN, credentials);
    return res.data.data;
  },
  register: async (payload: RegisterPayload): Promise<AuthTokens> => {
    const res = await apiClient.post<ApiResponse<AuthTokens>>(API_ROUTES.AUTH.REGISTER, payload);
    return res.data.data;
  },
  refresh: async (refreshToken: string): Promise<AuthTokens> => {
    const res = await apiClient.post<ApiResponse<AuthTokens>>(API_ROUTES.AUTH.REFRESH, {
      refresh_token: refreshToken,
    });
    return res.data.data;
  },
  getMe: async (): Promise<UserAccount> => {
    const res = await apiClient.get<ApiResponse<UserAccount>>(API_ROUTES.AUTH.ME);
    return res.data.data;
  },
  forgotPassword: async (payload: ForgotPasswordPayload): Promise<{ message: string }> => {
    const res = await apiClient.post<ApiResponse<{ message: string }>>(
      API_ROUTES.AUTH.FORGOT_PASSWORD,
      payload
    );
    return res.data.data;
  },
  resetPassword: async (payload: ResetPasswordPayload): Promise<{ message: string }> => {
    const res = await apiClient.post<ApiResponse<{ message: string }>>(
      API_ROUTES.AUTH.RESET_PASSWORD,
      payload
    );
    return res.data.data;
  },
};

// ── MSME Endpoints ─────────────────────────────────────────────────────────
export const msmeApi = {
  getProfile: async (): Promise<MSMEProfileDTO> => {
    const res = await apiClient.get<ApiResponse<MSMEProfileDTO>>(API_ROUTES.MSME.PROFILE);
    return res.data.data;
  },
  verifyIec: async (iecNumber: string): Promise<{ valid: boolean; company_name: string }> => {
    const res = await apiClient.post<ApiResponse<{ valid: boolean; company_name: string }>>(
      API_ROUTES.MSME.VERIFY_IEC,
      { iec_number: iecNumber }
    );
    return res.data.data;
  },
};

// ── Project Endpoints ──────────────────────────────────────────────────────
export const projectApi = {
  getProjects: async (): Promise<ExportProjectDTO[]> => {
    const res = await apiClient.get<ApiResponse<ExportProjectDTO[]>>(API_ROUTES.PROJECTS.LIST);
    return res.data.data;
  },
  createProject: async (project: Partial<ExportProjectDTO>): Promise<ExportProjectDTO> => {
    const res = await apiClient.post<ApiResponse<ExportProjectDTO>>(API_ROUTES.PROJECTS.CREATE, project);
    return res.data.data;
  },
};
