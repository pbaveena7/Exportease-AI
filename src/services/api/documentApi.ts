import { apiClient } from './axiosInstance';
import { DocumentDTO, GenerateDocumentPayload, ApiResponse, ExportDocument } from '@/types';

export const documentApi = {
  getDocuments: async (projectId: string, signal?: AbortSignal): Promise<ExportDocument[]> => {
    const res = await apiClient.get<ApiResponse<ExportDocument[]>>(`/projects/${projectId}/documents`, { signal });
    return res.data.data;
  },

  updateDocumentStatus: async (projectId: string, docId: string, status: string): Promise<ExportDocument> => {
    const res = await apiClient.put<ApiResponse<ExportDocument>>(`/projects/${projectId}/documents/${docId}/status`, { status });
    return res.data.data;
  },

  generateDocument: async (payload: GenerateDocumentPayload): Promise<DocumentDTO> => {
    const res = await apiClient.post<ApiResponse<DocumentDTO>>('/documents/generate', payload);
    return res.data.data;
  },

  downloadDocumentUrl: (documentId: string): string => {
    // Return a direct download URL or handle blob fetching if backend requires auth
    return `/api/documents/${documentId}/pdf`;
  },
};
