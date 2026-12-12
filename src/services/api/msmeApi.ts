import apiClient from './axiosInstance';
import { MSMEProfileDTO } from '@/types';

export const msmeApi = {
  getProfile: async (signal?: AbortSignal): Promise<MSMEProfileDTO> => {
    const response = await apiClient.get<MSMEProfileDTO>('/api/msme/profile', { signal });
    return response.data;
  },

  createProfile: async (payload: Partial<MSMEProfileDTO>, signal?: AbortSignal): Promise<MSMEProfileDTO> => {
    const response = await apiClient.post<MSMEProfileDTO>('/api/msme/profile', payload, { signal });
    return response.data;
  },

  updateProfile: async (payload: Partial<MSMEProfileDTO>, signal?: AbortSignal): Promise<MSMEProfileDTO> => {
    const response = await apiClient.put<MSMEProfileDTO>('/api/msme/profile', payload, { signal });
    return response.data;
  }
};
