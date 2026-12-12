import { create } from 'zustand';
import { ExportPlan } from '@/types';
import { exportPlanApi } from '@/services/api/exportPlanApi';

interface ExportPlanState {
  // Server State
  planData: ExportPlan | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchExportPlan: (projectId: string) => Promise<void>;
  finalizeExportPlan: (projectId: string) => Promise<void>;
  clear: () => void;
}

export const useExportPlanStore = create<ExportPlanState>((set) => ({
  planData: null,
  isLoading: false,
  error: null,

  fetchExportPlan: async (projectId: string) => {
    set({ isLoading: true, error: null });
    try {
      const planData = await exportPlanApi.getExportPlan(projectId);
      set({ planData, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  finalizeExportPlan: async (projectId: string) => {
    set({ isLoading: true, error: null });
    try {
      const planData = await exportPlanApi.finalizeExportPlan(projectId);
      set({ planData, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  clear: () => set({ planData: null, error: null }),
}));
