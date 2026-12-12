import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';

export interface PublicRouteProps {
  children?: React.ReactNode;
}

/**
 * PublicRoute — Guards guest-only routes (login, register).
 * Redirects already-authenticated users to /dashboard.
 */
export const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
  const { isAuthenticated, isInitializing } = useAuthStore();

  // Wait for auth check to complete before redirecting
  if (isInitializing) return null;

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};
