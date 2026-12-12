// ============================================================================
// API ROUTES CONSTANTS (SET 1, SET 2, SET 3)
// ============================================================================

export const API_ROUTES = {
  // SET 3: Core FastAPI Endpoints
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  MSME: {
    PROFILE: '/msme/profile',
    VERIFY_IEC: '/msme/verify-iec',
    PRODUCTS: '/msme/products',
  },
  PROJECTS: {
    LIST: '/projects',
    DETAIL: (id: string) => `/projects/${id}`,
    CREATE: '/projects',
    UPDATE: (id: string) => `/projects/${id}`,
  },
  DOCUMENTS: {
    LIST: (projectId: string) => `/projects/${projectId}/documents`,
    GENERATE: '/documents/generate',
    DOWNLOAD: (docId: string) => `/documents/${docId}/pdf`,
  },

  // SET 2: Verified RAG Endpoints
  RAG: {
    QUERY: '/rag/query',
    CITATIONS: '/rag/citations',
    VERIFY_HS: '/rag/verify-hs',
  },

  // SET 1: Multi-Agent WebSocket Endpoints
  WS: {
    AGENT_TRACE: (projectId: string) => `/agent-trace/${projectId}`,
    CHAT: (projectId: string) => `/chat/${projectId}`,
  },
};
