import { create } from 'zustand';
import { MarketIntelligence } from '@/types';
import { marketApi } from '@/services/api/marketApi';

interface MarketState {
  // Server State
  marketData: MarketIntelligence | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchMarketData: (projectId: string) => Promise<void>;
  refreshMarketData: (projectId: string) => Promise<void>;
  clear: () => void;
}

export const useMarketStore = create<MarketState>((set) => ({
  marketData: null,
  isLoading: false,
  error: null,

  fetchMarketData: async (projectId: string) => {
    set({ isLoading: true, error: null });
    try {
      const marketData = await marketApi.getMarketAnalysis(projectId);
      set({ marketData, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  refreshMarketData: async (projectId: string) => {
    set({ isLoading: true, error: null });
    try {
      const marketData = await marketApi.refreshMarketData(projectId);
      set({ marketData, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  clear: () => set({ marketData: null, error: null }),
}));
