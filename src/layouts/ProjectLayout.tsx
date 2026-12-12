import React, { useEffect } from 'react';
import { Outlet, useParams, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Sparkles,
  Cpu,
  Binary,
  ShieldCheck,
  FileText,
  Award,
  TrendingUp,
  AlertTriangle,
  CalendarCheck,
  Globe2,
  Ship,
  DollarSign,
  ChevronDown,
} from 'lucide-react';
import { useProjectStore } from '@/stores/projectStore';
import { Badge, CircularProgress, Dropdown } from '@/components/ui';
import { formatUSD } from '@/utils/formatters';
import { cn } from '@/utils/cn';

// Sample fallback project data for immediate navigation
const DEFAULT_PROJECT = {
  id: 'proj-101',
  msme_id: 'msme-001',
  title: 'German Market Entry: 10 MT Organic Moringa Leaf Powder to Hamburg',
  product_id: 'prod-01',
  product_name: 'Organic Certified Moringa Leaf Powder',
  destination_country: 'Germany',
  destination_port: 'Port of Hamburg (DEHAM)',
  origin_port: 'Jawaharlal Nehru Port, Mumbai (INNSA)',
  incoterm: 'CIF' as const,
  shipping_mode: 'Ocean FCL' as const,
  shipment_value_usd: 85000,
  quantity_units: 10000,
  target_dispatch_date: '2026-09-15',
  status: 'ready_to_ship' as const,
  readiness_score: 94,
  created_at: '2026-08-01',
  updated_at: '2026-08-24',
};

export const ProjectLayout: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { projects, activeProject, setActiveProject, setProjects } = useProjectStore();

  useEffect(() => {
    if (projects.length === 0) {
      setProjects([DEFAULT_PROJECT]);
    }
    if (projectId) {
      setActiveProject(projectId);
    }
  }, [projectId, projects.length, setActiveProject, setProjects]);

  const currentProject = activeProject || DEFAULT_PROJECT;

  const projectNavItems = [
    { label: 'Overview', path: `/projects/${projectId}`, icon: <LayoutDashboard size={15} />, end: true },
    { label: 'Analysis Wizard', path: `/projects/${projectId}/analysis`, icon: <Sparkles size={15} /> },
    { label: 'Live Agent Trace', path: `/projects/${projectId}/agents`, icon: <Cpu size={15} />, badge: 'Live' },
    { label: 'HS Classification', path: `/projects/${projectId}/hs`, icon: <Binary size={15} /> },
    { label: 'Compliance Report', path: `/projects/${projectId}/compliance`, icon: <ShieldCheck size={15} /> },
    { label: 'Trade Documents', path: `/projects/${projectId}/documents`, icon: <FileText size={15} /> },
    { label: 'Certifications', path: `/projects/${projectId}/certifications`, icon: <Award size={15} /> },
    { label: 'Market Analysis', path: `/projects/${projectId}/market`, icon: <TrendingUp size={15} /> },
    { label: 'Risk Radar', path: `/projects/${projectId}/risk`, icon: <AlertTriangle size={15} /> },
    { label: '90-Day Export Plan', path: `/projects/${projectId}/export-plan`, icon: <CalendarCheck size={15} /> },
  ];

  const projectSwitchItems = [
    {
      id: 'proj-101',
      label: '🇩🇪 Germany: 10 MT Organic Moringa Powder',
      onClick: () => navigate('/projects/proj-101'),
    },
    {
      id: 'proj-102',
      label: '🇦🇪 UAE: High-Curcumin Turmeric to Dubai',
      onClick: () => navigate('/projects/proj-102'),
    },
    {
      id: 'proj-103',
      label: '🇬🇧 UK: Alleppey Bold Cardamom to London',
      onClick: () => navigate('/projects/proj-103'),
    },
    {
      id: 'new',
      label: '+ Create New Export Project',
      onClick: () => navigate('/projects/new'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Project Context Card */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl relative overflow-hidden backdrop-blur-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 flex-wrap">
              <Dropdown
                trigger={
                  <button className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 hover:border-slate-600 text-xs font-semibold text-slate-200 transition-colors">
                    <Globe2 size={14} className="text-brand-400" />
                    <span>Project: {currentProject.id}</span>
                    <ChevronDown size={14} className="text-slate-400" />
                  </button>
                }
                items={projectSwitchItems}
                align="left"
              />
              <Badge variant="primary">
                Destination: {currentProject.destination_country}
              </Badge>
              <Badge variant="agent" dot pulse>
                AI Analyzed
              </Badge>
              <span className="text-xs text-slate-400 font-mono">
                Port: {currentProject.destination_port}
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-100 tracking-tight">
              {currentProject.title}
            </h2>

            <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap">
              <span className="flex items-center gap-1 text-slate-300">
                <Ship size={14} className="text-cyan-400" />
                {currentProject.shipping_mode} • {currentProject.origin_port}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-300 font-mono font-semibold">
                <DollarSign size={14} className="text-emerald-400" />
                {formatUSD(currentProject.shipment_value_usd)} ({currentProject.incoterm})
              </span>
              <span>•</span>
              <span>Target Dispatch: <strong className="text-slate-200">{currentProject.target_dispatch_date}</strong></span>
            </div>
          </div>

          {/* Right Readiness Metric */}
          <div className="flex items-center gap-4 pl-0 lg:pl-6 lg:border-l border-slate-800 shrink-0">
            <div className="text-right">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Export Readiness</div>
              <div className="text-2xl font-black font-display text-emerald-400">
                {currentProject.readiness_score}%
              </div>
              <div className="text-[10px] text-slate-400">Verified by 5 Agents</div>
            </div>
            <CircularProgress
              value={currentProject.readiness_score}
              size={56}
              strokeWidth={6}
              variant="agent"
              showPercentage={false}
            />
          </div>
        </div>

        {/* Project Sub-navigation Scrollable Tabs */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {projectNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap',
                  isActive
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                )
              }
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge && (
                <span className="px-1.5 py-0.2 text-[9px] font-mono rounded bg-purple-500/30 text-purple-200 uppercase font-bold">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Child Route Content */}
      <div className="animate-in fade-in duration-200">
        <Outlet />
      </div>
    </div>
  );
};
