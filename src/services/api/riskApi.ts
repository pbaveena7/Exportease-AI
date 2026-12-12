import { apiClient } from './axiosInstance';
import { RiskProfile, ApiResponse } from '@/types';

export const riskApi = {
  getRiskAnalysis: async (projectId: string, signal?: AbortSignal): Promise<RiskProfile> => {
    const res = await apiClient.get<ApiResponse<RiskProfile>>(`/projects/${projectId}/risk`, { signal });
    return res.data.data;
  },

  recalculateRisk: async (projectId: string): Promise<RiskProfile> => {
    const res = await apiClient.post<ApiResponse<RiskProfile>>(`/projects/${projectId}/risk/recalculate`);
    return res.data.data;
  },
};
