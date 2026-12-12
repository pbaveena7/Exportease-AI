// ============================================================================
// AUTH STORE — Enterprise Zustand store with JWT lifecycle management
// ============================================================================

import { create } from 'zustand';
import {
  UserAccount,
  MSMEProfileDTO,
  UserRole,
  LoginPayload,
  RegisterPayload,
  AuthError,
} from '@/types/api.types';
import { authService } from '@/services/api/authService';

// Storage keys — never store raw passwords
const TOKEN_KEY = 'exportease_access_token';
const REFRESH_KEY = 'exportease_refresh_token';

// Safe storage access for non-browser environments (tests/SSR)
const getStorageItem = (key: string) => {
  if (typeof localStorage !== 'undefined') {
    return localStorage.getItem(key);
  }
  return null;
};

interface AuthState {
  // Core state
  user: UserAccount | null;
  profile: MSMEProfileDTO | null;
  isAuthenticated: boolean;
  accessToken: string | null;

  // Async state
  isLoading: boolean;
  isInitializing: boolean;
  error: string | null;
  fieldErrors: Record<string, string[]>;

  // Session
  sessionExpiresAt: number | null;
  refreshTimerId: ReturnType<typeof setTimeout> | null;

  // Actions
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  refreshSession: () => Promise<void>;
  initializeAuth: () => Promise<void>;
  setProfile: (profile: MSMEProfileDTO) => void;
  clearError: () => void;
  scheduleRefresh: (expiresInSeconds: number) => void;

  // Role helpers
  hasRole: (role: UserRole) => boolean;
  isAdmin: () => boolean;
  isReviewer: () => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  // Initial state — hydrate auth flag from localStorage token presence
  user: null,
  profile: null,
  isAuthenticated: Boolean(getStorageItem(TOKEN_KEY)),
  accessToken: getStorageItem(TOKEN_KEY),
  isLoading: false,
  isInitializing: true,
  error: null,
  fieldErrors: {},
  sessionExpiresAt: null,
  refreshTimerId: null,

  // ── Login ──────────────────────────────────────────────────────────────
  login: async (payload) => {
    set({ isLoading: true, error: null, fieldErrors: {} });
    try {
      const tokens = await authService.login(payload);

      localStorage.setItem(TOKEN_KEY, tokens.access_token);
      localStorage.setItem(REFRESH_KEY, tokens.refresh_token);

      const expiresAt = Date.now() + tokens.expires_in * 1000;

      set({
        accessToken: tokens.access_token,
        isAuthenticated: true,
        sessionExpiresAt: expiresAt,
        isLoading: false,
      });

      // Schedule silent refresh 60s before expiry
      get().scheduleRefresh(tokens.expires_in);

      // Fetch user profile
      const user = await authService.getMe();
      set({ user });
    } catch (err: any) {
      const authErr = parseAuthError(err);
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_KEY);
      set({
        isLoading: false,
        isAuthenticated: false,
        accessToken: null,
        user: null,
        error: authErr.message,
        fieldErrors: authErr.errors || {},
      });
      throw err;
    }
  },

  // ── Register ───────────────────────────────────────────────────────────
  register: async (payload) => {
    set({ isLoading: true, error: null, fieldErrors: {} });
    try {
      const tokens = await authService.register(payload);

      localStorage.setItem(TOKEN_KEY, tokens.access_token);
      localStorage.setItem(REFRESH_KEY, tokens.refresh_token);

      const expiresAt = Date.now() + tokens.expires_in * 1000;

      set({
        accessToken: tokens.access_token,
        isAuthenticated: true,
        sessionExpiresAt: expiresAt,
        isLoading: false,
      });

      get().scheduleRefresh(tokens.expires_in);

      const user = await authService.getMe();
      set({ user });
    } catch (err: any) {
      const authErr = parseAuthError(err);
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_KEY);
      set({
        isLoading: false,
        isAuthenticated: false,
        accessToken: null,
        user: null,
        error: authErr.message,
        fieldErrors: authErr.errors || {},
      });
      throw err;
    }
  },

  // ── Logout ─────────────────────────────────────────────────────────────
  logout: () => {
    const { refreshTimerId } = get();
    if (refreshTimerId) clearTimeout(refreshTimerId);

    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);

    set({
      user: null,
      profile: null,
      isAuthenticated: false,
      accessToken: null,
      sessionExpiresAt: null,
      refreshTimerId: null,
      error: null,
      fieldErrors: {},
    });
  },

  // ── Refresh Session ────────────────────────────────────────────────────
  refreshSession: async () => {
    const refreshToken = localStorage.getItem(REFRESH_KEY);
    if (!refreshToken) {
      get().logout();
      return;
    }

    try {
      const tokens = await authService.refresh(refreshToken);

      localStorage.setItem(TOKEN_KEY, tokens.access_token);
      localStorage.setItem(REFRESH_KEY, tokens.refresh_token);

      const expiresAt = Date.now() + tokens.expires_in * 1000;

      set({
        accessToken: tokens.access_token,
        sessionExpiresAt: expiresAt,
      });

      get().scheduleRefresh(tokens.expires_in);
    } catch (_err) {
      // Refresh failed — session expired, force logout
      get().logout();
    }
  },

  // ── Initialize Auth (app boot) ─────────────────────────────────────────
  initializeAuth: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      set({ isInitializing: false, isAuthenticated: false });
      return;
    }

    try {
      const user = await authService.getMe();
      set({
        user,
        isAuthenticated: true,
        accessToken: token,
        isInitializing: false,
      });
    } catch (_err) {
      // Token invalid or expired, try refresh
      try {
        await get().refreshSession();
        const user = await authService.getMe();
        set({ user, isInitializing: false });
      } catch (_refreshErr) {
        get().logout();
        set({ isInitializing: false });
      }
    }
  },

  // ── Profile ────────────────────────────────────────────────────────────
  setProfile: (profile) => set({ profile }),

  // ── Error clearing ─────────────────────────────────────────────────────
  clearError: () => set({ error: null, fieldErrors: {} }),

  // ── Role helpers ───────────────────────────────────────────────────────
  hasRole: (role: UserRole) => {
    const { user } = get();
    if (!user) return false;
    const hierarchy: Record<UserRole, number> = {
      MSME_USER: 1,
      REVIEWER: 2,
      ADMIN: 3,
    };
    return hierarchy[user.role] >= hierarchy[role];
  },

  isAdmin: () => get().user?.role === 'ADMIN',
  isReviewer: () => get().user?.role === 'REVIEWER' || get().user?.role === 'ADMIN',

  // ── Internal: schedule silent refresh ──────────────────────────────────
  scheduleRefresh: (expiresInSeconds: number) => {
    const { refreshTimerId } = get();
    if (refreshTimerId) clearTimeout(refreshTimerId);

    // Refresh 60 seconds before expiry, minimum 10 seconds
    const refreshDelay = Math.max((expiresInSeconds - 60) * 1000, 10000);
    const timerId = setTimeout(() => {
      get().refreshSession();
    }, refreshDelay);

    set({ refreshTimerId: timerId });
  },
}));

// ── Helper: parse axios error into AuthError shape ─────────────────────────
function parseAuthError(err: any): AuthError {
  if (err?.response?.data) {
    const data = err.response.data;
    return {
      status: 'error',
      message: data.message || data.detail || 'Authentication failed',
      errors: data.errors,
      code: data.code,
    };
  }
  if (err?.message === 'Network Error') {
    return {
      status: 'error',
      message: 'Unable to reach the server. Please check your connection.',
    };
  }
  return {
    status: 'error',
    message: err?.message || 'An unexpected error occurred',
  };
}
