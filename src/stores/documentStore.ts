import { create } from 'zustand';
import { DocumentDTO, GenerateDocumentPayload, ExportDocument } from '@/types';
import { documentApi } from '@/services/api/documentApi';

interface DocumentState {
  // Server State
  documents: ExportDocument[];
  isLoading: boolean;
  error: string | null;

  // UI State
  isGenerating: boolean;
  selectedDocumentId: string | null;

  // Actions
  fetchDocuments: (projectId: string) => Promise<void>;
  generateDocument: (payload: GenerateDocumentPayload) => Promise<void>;
  updateDocumentStatus: (projectId: string, docId: string, status: string) => Promise<void>;
  setSelectedDocument: (id: string | null) => void;
  clear: () => void;
}

export const useDocumentStore = create<DocumentState>((set) => ({
  documents: [],
  isLoading: false,
  error: null,
  isGenerating: false,
  selectedDocumentId: null,

  fetchDocuments: async (projectId: string) => {
    set({ isLoading: true, error: null });
    try {
      const documents = await documentApi.getDocuments(projectId);
      set({ documents, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  generateDocument: async (payload: GenerateDocumentPayload) => {
    set({ isGenerating: true, error: null });
    try {
      const doc = await documentApi.generateDocument(payload);
      // We don't update ExportDocuments here, because generateDocument returns DocumentDTO.
      set({ isGenerating: false });
    } catch (err: any) {
      set({ error: err.message, isGenerating: false });
    }
  },

  updateDocumentStatus: async (projectId: string, docId: string, status: string) => {
    set({ error: null });
    try {
      const updatedDoc = await documentApi.updateDocumentStatus(projectId, docId, status);
      set((state) => ({
        documents: state.documents.map(d => d.id === updatedDoc.id ? updatedDoc : d)
      }));
    } catch (err: any) {
      set({ error: err.message });
    }
  },

  setSelectedDocument: (id) => set({ selectedDocumentId: id }),

  clear: () => set({ documents: [], error: null, selectedDocumentId: null }),
}));
