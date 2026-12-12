import React from 'react';
import { Outlet } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

export const RootLayout: React.FC = () => {
  return (
    <AppShell>
      <Breadcrumbs />
      <Outlet />
    </AppShell>
  );
};
