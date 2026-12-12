import { create } from 'zustand';
import { CertificationRequirement } from '@/types';
import { certificationApi } from '@/services/api/certificationApi';

interface CertificationState {
  // Server State
  certifications: CertificationRequirement[];
  isLoading: boolean;
  error: string | null;

  // UI State
  isApplying: boolean;

  // Actions
  fetchCertifications: (projectId: string) => Promise<void>;
  applyForCertification: (certificationId: string) => Promise<void>;
  clear: () => void;
}

export const useCertificationStore = create<CertificationState>((set, get) => ({
  certifications: [],
  isLoading: false,
  error: null,
  isApplying: false,

  fetchCertifications: async (projectId: string) => {
    set({ isLoading: true, error: null });
    try {
      const certifications = await certificationApi.getCertifications(projectId);
      set({ certifications, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  applyForCertification: async (certificationId: string) => {
    set({ isApplying: true, error: null });
    try {
      await certificationApi.applyForCertification(certificationId);
      // Mocking update since applyForCertification returns CertificationDTO
      set({ isApplying: false });
    } catch (err: any) {
      set({ error: err.message, isApplying: false });
    }
  },

  clear: () => set({ certifications: [], error: null }),
}));
