import { apiClient } from './axiosInstance';
import { MarketAnalysisDTO, ApiResponse, MarketIntelligence } from '@/types';

export const marketApi = {
  getMarketAnalysis: async (projectId: string, signal?: AbortSignal): Promise<MarketIntelligence> => {
    const res = await apiClient.get<ApiResponse<MarketIntelligence>>(`/projects/${projectId}/market-analysis`, { signal });
    return res.data.data;
  },

  refreshMarketData: async (projectId: string): Promise<MarketIntelligence> => {
    const res = await apiClient.post<ApiResponse<MarketIntelligence>>(`/projects/${projectId}/market-analysis/refresh`);
    return res.data.data;
  },
};
