import { create } from 'zustand';
import { ComplianceReportDTO } from '@/types';
import { complianceApi } from '@/services/api/complianceApi';

interface ComplianceState {
  // Server State
  report: ComplianceReportDTO | null;
  isLoading: boolean;
  error: string | null;

  // UI State
  activeTab: 'duties' | 'restrictions' | 'documents' | 'sanctions';

  // Actions
  fetchReport: (projectId: string) => Promise<void>;
  generateReport: (projectId: string) => Promise<void>;
  setActiveTab: (tab: 'duties' | 'restrictions' | 'documents' | 'sanctions') => void;
  clear: () => void;
}

export const useComplianceStore = create<ComplianceState>((set) => ({
  report: null,
  isLoading: false,
  error: null,
  activeTab: 'duties',

  fetchReport: async (projectId: string) => {
    set({ isLoading: true, error: null });
    try {
      const report = await complianceApi.getComplianceReport(projectId);
      set({ report, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  generateReport: async (projectId: string) => {
    set({ isLoading: true, error: null });
    try {
      const report = await complianceApi.generateReport(projectId);
      set({ report, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  setActiveTab: (tab) => set({ activeTab: tab }),

  clear: () => set({ report: null, error: null, activeTab: 'duties' }),
}));
