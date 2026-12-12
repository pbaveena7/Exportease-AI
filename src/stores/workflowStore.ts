import { create } from 'zustand';
import { AnalysisResultDTO } from '@/types';
import { analysisApi } from '@/services/api/analysisApi';

interface WorkflowState {
  // Server State
  analysisResult: AnalysisResultDTO | null;
  isLoading: boolean;
  error: string | null;

  // UI State
  currentStepIndex: number;
  completedSteps: string[];

  // Actions
  fetchAnalysisStatus: (projectId: string) => Promise<void>;
  setCurrentStepIndex: (index: number) => void;
  markStepComplete: (stepId: string) => void;
  clear: () => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  analysisResult: null,
  isLoading: false,
  error: null,
  currentStepIndex: 0,
  completedSteps: [],

  fetchAnalysisStatus: async (projectId: string) => {
    set({ isLoading: true, error: null });
    try {
      const result = await analysisApi.getAnalysisStatus(projectId);
      set({ analysisResult: result, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  setCurrentStepIndex: (index: number) => set({ currentStepIndex: index }),

  markStepComplete: (stepId: string) => {
    const current = get().completedSteps;
    if (!current.includes(stepId)) {
      set({ completedSteps: [...current, stepId] });
    }
  },

  clear: () => set({ analysisResult: null, currentStepIndex: 0, completedSteps: [], error: null }),
}));
