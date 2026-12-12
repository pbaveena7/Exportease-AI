import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ScanSearch,
  Binary,
  FileText,
  ShieldCheck,
  LineChart,
  Users,
  Scale,
  Bot,
  FolderKanban,
  Ship,
  Bell,
  Settings,
  User,
  PanelLeftClose,
  PanelRightClose
} from 'lucide-react';
import { useUiStore } from '@/stores/uiStore';
import { useAuthStore } from '@/stores/authStore';
import { cn } from '@/utils/cn';
import { NAVIGATION_ITEMS, NavItem } from '@/constants/navigation';

const IconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard size={18} />,
  ScanSearch: <ScanSearch size={18} />,
  Binary: <Binary size={18} />,
  FileText: <FileText size={18} />,
  ShieldCheck: <ShieldCheck size={18} />,
  LineChart: <LineChart size={18} />,
  Users: <Users size={18} />,
  Scale: <Scale size={18} />,
  Bot: <Bot size={18} />,
  FolderKanban: <FolderKanban size={18} />,
  Ship: <Ship size={18} />,
  Bell: <Bell size={18} />,
  Settings: <Settings size={18} />,
  User: <User size={18} />
};

export const Sidebar: React.FC = () => {
  const { isSidebarCollapsed, toggleSidebar } = useUiStore();
  const location = useLocation();

  return (
    <aside
      className={cn(
        'h-screen bg-[#0f172a] text-slate-300 transition-all duration-300 flex flex-col z-20 shrink-0 shadow-xl border-r border-slate-800',
        isSidebarCollapsed ? 'w-20' : 'w-[280px]'
      )}
    >
      {/* Logo Area */}
      <div className="h-20 flex items-center px-6 shrink-0 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
            <ScanSearch className="text-white" size={18} />
          </div>
          {!isSidebarCollapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-[15px] text-white leading-tight tracking-wide">ExportEase</span>
              <span className="text-[10px] text-slate-400 font-medium">AI Export Assistant</span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1 custom-scrollbar">
        {NAVIGATION_ITEMS.map((item: NavItem, index: number) => {
          const isActive = location.pathname.startsWith(item.path) || (item.path === '/dashboard' && location.pathname === '/');

          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group relative animate-fade-in-up',
                isActive
                  ? 'bg-indigo-600/10 text-indigo-400 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              )}
              style={{ animationDelay: `${index * 50}ms`, opacity: 0, animationFillMode: 'forwards' }}
              title={isSidebarCollapsed ? item.label : undefined}
            >
              <span className={cn('shrink-0', isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-300')}>
                {IconMap[item.iconName] || <FileText size={18} />}
              </span>
              {!isSidebarCollapsed && <span className="flex-1 truncate">{item.label}</span>}
              {isActive && !isSidebarCollapsed && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-indigo-500 rounded-r-md" />
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Collapse Toggle */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={toggleSidebar}
          className="flex items-center gap-3 w-full px-3 py-2 text-slate-400 hover:text-white transition-colors text-sm font-medium rounded-lg hover:bg-slate-800"
        >
          {isSidebarCollapsed ? (
            <PanelRightClose size={18} className="mx-auto" />
          ) : (
            <>
              <PanelLeftClose size={18} />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};
