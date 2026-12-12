import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home, FolderKanban } from 'lucide-react';
import { useProjectStore } from '@/stores/projectStore';
import { cn } from '@/utils/cn';

export const Breadcrumbs: React.FC<{ className?: string }> = ({ className }) => {
  const location = useLocation();
  const { activeProject } = useProjectStore();

  const pathnames = location.pathname.split('/').filter((x) => x);

  // Friendly name mappings
  const routeNameMap: Record<string, string> = {
    dashboard: 'Dashboard',
    profile: 'MSME Profile',
    projects: 'Export Projects',
    new: 'New Project Analysis',
    analysis: 'Analysis Wizard',
    agents: 'Live Agent Trace',
    hs: 'HS Classification',
    compliance: 'Compliance Report',
    documents: 'Trade Documents',
    certifications: 'Certifications',
    market: 'Market Analysis',
    risk: 'Risk Radar',
    'export-plan': 'Export Plan',
    chat: 'AI Trade Advisor',
    showcase: 'Design System',
  };

  if (pathnames.length === 0 || location.pathname === '/') {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center text-xs text-muted mb-6', className)}>
      <ol className="flex items-center gap-1.5 flex-wrap">
        <li>
          <Link
            to="/dashboard"
            className="flex items-center gap-1 hover:text-primary transition-colors text-muted"
          >
            <Home size={13} />
            <span>Home</span>
          </Link>
        </li>

        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;

          // Check if this segment is a project ID
          const isProjectId = activeProject && (name === activeProject.id || name.startsWith('proj-'));
          const displayName = isProjectId
            ? activeProject.title
            : routeNameMap[name] || name;

          return (
            <React.Fragment key={routeTo}>
              <li className="text-slate-600 flex items-center">
                <ChevronRight size={13} />
              </li>
              <li>
                {isLast ? (
                  <span className="font-semibold text-primary flex items-center gap-1">
                    {isProjectId && <FolderKanban size={13} className="text-brand-400" />}
                    <span className="truncate max-w-[200px] sm:max-w-md">{displayName}</span>
                  </span>
                ) : (
                  <Link
                    to={routeTo}
                    className="hover:text-primary transition-colors flex items-center gap-1"
                  >
                    {isProjectId && <FolderKanban size={13} className="text-brand-400" />}
                    <span className="truncate max-w-[150px]">{displayName}</span>
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};
