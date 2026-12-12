import { apiClient } from './axiosInstance';
import { ExportPlan, ApiResponse } from '@/types';

export const exportPlanApi = {
  getExportPlan: async (projectId: string, signal?: AbortSignal): Promise<ExportPlan> => {
    const res = await apiClient.get<ApiResponse<ExportPlan>>(`/projects/${projectId}/export-plan`, { signal });
    return res.data.data;
  },

  finalizeExportPlan: async (projectId: string): Promise<ExportPlan> => {
    const res = await apiClient.post<ApiResponse<ExportPlan>>(`/projects/${projectId}/export-plan/finalize`);
    return res.data.data;
  },
};
