import { apiClient } from './axiosInstance';
import { API_ROUTES } from '@/constants/apiRoutes';
import { ExportProjectDTO, CreateProjectPayload, ApiResponse } from '@/types';

export const projectApi = {
  getProjects: async (signal?: AbortSignal): Promise<ExportProjectDTO[]> => {
    const res = await apiClient.get<ApiResponse<ExportProjectDTO[]>>(
      API_ROUTES.PROJECTS.LIST,
      { signal }
    );
    return res.data.data;
  },

  getProject: async (projectId: string, signal?: AbortSignal): Promise<ExportProjectDTO> => {
    const res = await apiClient.get<ApiResponse<ExportProjectDTO>>(
      API_ROUTES.PROJECTS.DETAIL(projectId),
      { signal }
    );
    return res.data.data;
  },

  createProject: async (payload: CreateProjectPayload): Promise<ExportProjectDTO> => {
    const res = await apiClient.post<ApiResponse<ExportProjectDTO>>(
      API_ROUTES.PROJECTS.CREATE,
      payload
    );
    return res.data.data;
  },
};
