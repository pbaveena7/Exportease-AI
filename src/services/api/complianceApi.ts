import { apiClient } from './axiosInstance';
import { ComplianceReportDTO, ApiResponse } from '@/types';

export const complianceApi = {
  getComplianceReport: async (projectId: string, signal?: AbortSignal): Promise<ComplianceReportDTO> => {
    const res = await apiClient.get<ApiResponse<ComplianceReportDTO>>(`/projects/${projectId}/compliance`, { signal });
    return res.data.data;
  },

  generateReport: async (projectId: string): Promise<ComplianceReportDTO> => {
    const res = await apiClient.post<ApiResponse<ComplianceReportDTO>>(`/projects/${projectId}/compliance/generate`);
    return res.data.data;
  },
};
