import { create } from 'zustand';
import { RiskProfile } from '@/types';
import { riskApi } from '@/services/api/riskApi';

interface RiskState {
  // Server State
  riskData: RiskProfile | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchRiskAnalysis: (projectId: string) => Promise<void>;
  recalculateRisk: (projectId: string) => Promise<void>;
  clear: () => void;
}

export const useRiskStore = create<RiskState>((set) => ({
  riskData: null,
  isLoading: false,
  error: null,

  fetchRiskAnalysis: async (projectId: string) => {
    set({ isLoading: true, error: null });
    try {
      const riskData = await riskApi.getRiskAnalysis(projectId);
      set({ riskData, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  recalculateRisk: async (projectId: string) => {
    set({ isLoading: true, error: null });
    try {
      const riskData = await riskApi.recalculateRisk(projectId);
      set({ riskData, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  clear: () => set({ riskData: null, error: null }),
}));
