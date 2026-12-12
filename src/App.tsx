import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { Loader2 } from 'lucide-react';

// Layouts
import { RootLayout } from '@/layouts/RootLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { ProjectLayout } from '@/layouts/ProjectLayout';

// Routing Guards
import { ProtectedRoute } from '@/components/routing/ProtectedRoute';
import { PublicRoute } from '@/components/routing/PublicRoute';

// Lazy Loaded Pages
const LandingPage = lazy(() => import('@/pages/LandingPage').then(module => ({ default: module.LandingPage })));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage').then(module => ({ default: module.LoginPage })));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage').then(module => ({ default: module.RegisterPage })));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage').then(module => ({ default: module.ForgotPasswordPage })));
const DashboardPage = lazy(() => import('@/pages/DashboardPage').then(module => ({ default: module.DashboardPage })));
const ProfilePage = lazy(() => import('@/pages/settings/ProfilePage').then(module => ({ default: module.ProfilePage })));
const SettingsPage = lazy(() => import('@/pages/settings/SettingsPage').then(module => ({ default: module.SettingsPage })));
const ChatPage = lazy(() => import('@/pages/ChatPage').then(module => ({ default: module.ChatPage })));
const AiConsultantPage = lazy(() => import('@/pages/AiConsultantPage').then(module => ({ default: module.AiConsultantPage })));
const DocumentProcedurePage = lazy(() => import('@/pages/DocumentProcedurePage').then(module => ({ default: module.DocumentProcedurePage })));
const DesignSystemShowcase = lazy(() => import('@/pages/DesignSystemShowcase').then(module => ({ default: module.DesignSystemShowcase })));

// Project Pages Lazy Loaded
const ProjectsListPage = lazy(() => import('@/pages/projects/ProjectsListPage').then(module => ({ default: module.ProjectsListPage })));
const NewProjectPage = lazy(() => import('@/pages/projects/NewProjectPage').then(module => ({ default: module.NewProjectPage })));
const ProjectDetailPage = lazy(() => import('@/pages/projects/ProjectDetailPage').then(module => ({ default: module.ProjectDetailPage })));
const AnalysisWizardPage = lazy(() => import('@/pages/projects/AnalysisWizardPage').then(module => ({ default: module.AnalysisWizardPage })));
const AgentTracePage = lazy(() => import('@/pages/projects/AgentTracePage').then(module => ({ default: module.AgentTracePage })));
// For the remaining modules that we built in recent steps, sometimes they might export by different names if we missed something, but we exported as named exports.
const HSClassificationPage = lazy(() => import('@/pages/projects/HSClassificationPage').then(module => ({ default: module.HSClassificationPage || (module as any).default })));
const ComplianceReportPage = lazy(() => import('@/pages/projects/ComplianceReportPage').then(module => ({ default: module.ComplianceReportPage || (module as any).default })));
const DocumentsPage = lazy(() => import('@/pages/projects/DocumentsPage').then(module => ({ default: module.DocumentsPage || (module as any).default })));
const CertificationsPage = lazy(() => import('@/pages/projects/CertificationsPage').then(module => ({ default: module.CertificationsPage || (module as any).default })));
const MarketPage = lazy(() => import('@/pages/projects/MarketPage').then(module => ({ default: module.MarketPage || (module as any).default })));
const RiskPage = lazy(() => import('@/pages/projects/RiskPage').then(module => ({ default: module.RiskPage || (module as any).default })));
const ExportPlanPage = lazy(() => import('@/pages/projects/ExportPlanPage').then(module => ({ default: module.ExportPlanPage || (module as any).default })));

const FallbackLoader = () => (
  <div className="flex h-screen w-full items-center justify-center bg-obsidian-surface text-slate-500">
    <Loader2 className="animate-spin" size={32} />
  </div>
);

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<FallbackLoader />}>
          <Routes>
            {/* Public Landing Page */}
            <Route element={<RootLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/showcase" element={<DesignSystemShowcase />} />
            </Route>

            {/* Public Auth Routes (Guest Only) */}
            <Route element={<PublicRoute />}>
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              </Route>
            </Route>

            {/* Protected Application Routes */}
            <Route element={<ProtectedRoute />}>
              <Route element={<RootLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="/ai-consultant" element={<AiConsultantPage />} />
                <Route path="/my-exports" element={<DocumentProcedurePage />} />

                {/* Projects Management */}
                <Route path="/projects" element={<ProjectsListPage />} />
                <Route path="/projects/new" element={<NewProjectPage />} />

                {/* Top-Level Tool Routes for Sidebar Links */}
                <Route path="/product-analysis" element={<AnalysisWizardPage />} />
                <Route path="/hs-code" element={<HSClassificationPage />} />
                <Route path="/documentation" element={<DocumentsPage />} />
                <Route path="/compliance" element={<ComplianceReportPage />} />
                <Route path="/market-intelligence" element={<MarketPage />} />
                <Route path="/trade-policy" element={<RiskPage />} />
                <Route path="/shipment-tracking" element={<AgentTracePage />} />

                {/* Project Specific Nested Route Suite */}
                <Route path="/projects/:projectId" element={<ProjectLayout />}>
                  <Route index element={<ProjectDetailPage />} />
                  <Route path="analysis" element={<AnalysisWizardPage />} />
                  <Route path="agents" element={<AgentTracePage />} />
                  <Route path="hs" element={<HSClassificationPage />} />
                  <Route path="compliance" element={<ComplianceReportPage />} />
                  <Route path="documents" element={<DocumentsPage />} />
                  <Route path="certifications" element={<CertificationsPage />} />
                  <Route path="market" element={<MarketPage />} />
                  <Route path="risk" element={<RiskPage />} />
                  <Route path="export-plan" element={<ExportPlanPage />} />
                </Route>

                {/* Catch-all redirect */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
