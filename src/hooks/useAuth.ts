// ============================================================================
// useAuth Hook — Convenience wrapper over auth store with role checks
// ============================================================================

import { useCallback, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { UserRole } from '@/types/api.types';

export function useAuth() {
  const store = useAuthStore();

  const checkRole = useCallback(
    (requiredRole: UserRole) => store.hasRole(requiredRole),
    [store]
  );

  return {
    // State
    user: store.user,
    profile: store.profile,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    isInitializing: store.isInitializing,
    error: store.error,
    fieldErrors: store.fieldErrors,
    sessionExpiresAt: store.sessionExpiresAt,

    // Actions
    login: store.login,
    register: store.register,
    logout: store.logout,
    refreshSession: store.refreshSession,
    initializeAuth: store.initializeAuth,
    setProfile: store.setProfile,
    clearError: store.clearError,

    // Role helpers
    hasRole: checkRole,
    isAdmin: store.isAdmin(),
    isReviewer: store.isReviewer(),
    isMSMEUser: store.user?.role === 'MSME_USER',
    userRole: store.user?.role ?? null,
  };
}

/**
 * Hook to initialize auth on app boot.
 * Call once in the root component (main.tsx or App.tsx).
 */
export function useAuthInit() {
  const { initializeAuth, isInitializing } = useAuthStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return { isInitializing };
}
