import { apiClient } from './axiosInstance';
import { CertificationDTO, ApiResponse, CertificationRequirement } from '@/types';

export const certificationApi = {
  getCertifications: async (projectId: string, signal?: AbortSignal): Promise<CertificationRequirement[]> => {
    const res = await apiClient.get<ApiResponse<CertificationRequirement[]>>(`/projects/${projectId}/certifications`, { signal });
    return res.data.data;
  },

  applyForCertification: async (certificationId: string): Promise<CertificationDTO> => {
    const res = await apiClient.post<ApiResponse<CertificationDTO>>(`/certifications/${certificationId}/apply`);
    return res.data.data;
  },
};
