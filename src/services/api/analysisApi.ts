import { apiClient } from './axiosInstance';
import { AnalysisResultDTO, AnalysisWizardPayload, ApiResponse } from '@/types';

export const analysisApi = {
  startAnalysis: async (payload: AnalysisWizardPayload): Promise<AnalysisResultDTO> => {
    const res = await apiClient.post<ApiResponse<AnalysisResultDTO>>('/analysis/start', payload);
    return res.data.data;
  },

  getAnalysisStatus: async (projectId: string, signal?: AbortSignal): Promise<AnalysisResultDTO> => {
    const res = await apiClient.get<ApiResponse<AnalysisResultDTO>>(`/analysis/${projectId}/status`, { signal });
    return res.data.data;
  },

  getHSClassification: async (projectId: string, signal?: AbortSignal): Promise<any> => {
    const res = await apiClient.get<ApiResponse<any>>(`/api/hs/classification/${projectId}`, { signal });
    return res.data.data;
  }
};
