import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { ENV } from '@/utils/env';

const TOKEN_KEY = 'exportease_access_token';
const REFRESH_KEY = 'exportease_refresh_token';

/**
 * Enterprise Axios HTTP Client configured for SET 3 FastAPI Backend.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor: Attach JWT Bearer Token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Note: Use safe access for SSR/Node if needed, but this is a browser app mostly.
    const token = typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// Response Interceptor: Token Refresh + Session Expiry
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    // If request was cancelled by AbortController, just throw it (not an auth error)
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Only attempt refresh on 401, and only once per request
    if (error.response?.status === 401 && !originalRequest._retry && typeof window !== 'undefined') {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem(REFRESH_KEY);
        if (refreshToken) {
          const res = await axios.post(`${ENV.API_BASE_URL}/auth/refresh`, {
            refresh_token: refreshToken,
          });

          const { access_token, refresh_token: newRefresh } = res.data.data || res.data;

          localStorage.setItem(TOKEN_KEY, access_token);
          if (newRefresh) {
            localStorage.setItem(REFRESH_KEY, newRefresh);
          }

          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${access_token}`;
          }

          return apiClient(originalRequest);
        }
      } catch (_refreshError) {
        // Refresh failed — session fully expired
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(REFRESH_KEY);

        window.dispatchEvent(new CustomEvent('auth:session-expired'));
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

/**
 * Utility to create request cancellation tokens.
 * Usage:
 * const { signal, abort } = createCancelToken();
 * apiClient.get('/data', { signal });
 * // later if component unmounts:
 * abort();
 */
export const createCancelToken = () => {
  const controller = new AbortController();
  return {
    signal: controller.signal,
    abort: (reason?: string) => controller.abort(reason),
  };
};
