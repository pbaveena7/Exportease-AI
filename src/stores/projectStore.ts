import { create } from 'zustand';
import { ExportProjectDTO } from '@/types';
import { projectApi } from '@/services/api/projectApi';

interface ProjectState {
  // Server State
  projects: ExportProjectDTO[];
  activeProject: ExportProjectDTO | null;
  isLoading: boolean;
  error: string | null;

  // UI State
  activeProjectId: string | null;

  // Actions
  fetchProjects: () => Promise<void>;
  fetchProject: (id: string) => Promise<void>;
  setActiveProjectId: (id: string | null) => void;
  clear: () => void;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  activeProject: null,
  isLoading: false,
  error: null,
  activeProjectId: null,

  fetchProjects: async () => {
    set({ isLoading: true, error: null });
    try {
      const projects = await projectApi.getProjects();
      set({ projects, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchProject: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const activeProject = await projectApi.getProject(id);
      set({ activeProject, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  setActiveProjectId: (id: string | null) => {
    const projects = get().projects;
    const project = projects.find(p => p.id === id) || null;
    set({ activeProjectId: id, activeProject: project });
  },

  clear: () => set({ projects: [], activeProject: null, activeProjectId: null, error: null }),
}));
