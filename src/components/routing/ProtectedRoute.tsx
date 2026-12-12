import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { UserRole } from '@/types/api.types';
import { Skeleton } from '@/components/ui';

export interface ProtectedRouteProps {
  /** Optional minimum role required to access this route */
  requiredRole?: UserRole;
  children?: React.ReactNode;
}

/**
 * ProtectedRoute — Guards authenticated routes.
 *
 * - Redirects to /login if not authenticated (preserving intended location).
 * - Shows loading skeleton while auth is initializing.
 * - Optionally enforces role-based access (MSME_USER < REVIEWER < ADMIN).
 * - Redirects to /dashboard with insufficient permissions.
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  requiredRole,
  children,
}) => {
  const { isAuthenticated, isInitializing, hasRole } = useAuthStore();
  const location = useLocation();

  // Show skeleton while checking stored token on first load
  if (isInitializing) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-app">
        <div className="w-full max-w-md space-y-4 p-8">
          <Skeleton variant="rect" className="h-10 w-48 mx-auto" />
          <Skeleton variant="text" count={3} />
          <Skeleton variant="rect" className="h-12" />
        </div>
      </div>
    );
  }

  // Not authenticated → redirect to login, save intended destination
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role check — if requiredRole specified and user lacks permission
  if (requiredRole && !hasRole(requiredRole)) {
    return <Navigate to="/dashboard" state={{ insufficientRole: true }} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};
