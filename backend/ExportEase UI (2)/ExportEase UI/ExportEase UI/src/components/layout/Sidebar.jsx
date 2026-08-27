import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_OUT_EXPO } from '../animations';
import {
  LayoutDashboard, Package, Hash, FolderKanban, FileCheck2, ShieldCheck,
  Ship, FileText, Award, Globe, Users, Bot, Sparkles, AlertTriangle,
  BookOpen, Bell, Settings, User, ChevronLeft, ChevronRight, Compass, Palette
} from 'lucide-react';
import { cn } from '../../lib/cn';
import Tooltip from '../ui/Tooltip';

const navCategories = [
  {
    title: 'MAIN',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, badge: null },
      { label: 'Product Analysis', path: '/product-analysis', icon: Package, badge: null },
      { label: 'HS Code Finder', path: '/hs-finder', icon: Hash, badge: 'AI' },
      { label: 'Document Procedure', path: '/document-procedure', icon: FileCheck2, badge: '72%' },
      { label: 'Compliance Checker', path: '/compliance', icon: ShieldCheck, badge: '94%' },
    ],
  },
  {
    title: 'DOCUMENTS',
    items: [
      { label: 'Documentation Center', path: '/documents', icon: FileText, badge: null },
      { label: 'Certificate Center', path: '/certifications', icon: Award, badge: null },
    ],
  },
  {
    title: 'MARKET & BUYERS',
    items: [
      { label: 'Market Intelligence', path: '/market-intelligence', icon: Globe, badge: null },
      { label: 'Buyer Matching', path: '/buyer-discovery', icon: Users, badge: null },
      { label: 'Global Metrics', path: '/global-metrics', icon: Globe, badge: 'New' },
    ],
  },
  {
    title: 'AI TOOLS & AGENTS',
    items: [
      { label: 'AI Agents Command', path: '/agents', icon: Sparkles, badge: '7 Live' },
      { label: 'Smart Recommendations', path: '/smart-recommendations', icon: Sparkles, badge: 'New' },
      { label: 'AI Export Consultant', path: '/ai-consultant', icon: Bot, badge: 'AI' },
      { label: 'AG-01: Product Intel', path: '/product-analysis', icon: Package, badge: null },
      { label: 'AG-02: HS Classification', path: '/hs-finder', icon: Hash, badge: null },
      { label: 'AG-03: Compliance Agent', path: '/compliance', icon: ShieldCheck, badge: null },
      { label: 'AG-04: Document Agent', path: '/documents', icon: FileText, badge: null },
      { label: 'AG-05: Market Intel', path: '/market-intelligence', icon: Globe, badge: null },
      { label: 'AG-06: Risk Agent', path: '/risk', icon: AlertTriangle, badge: null },
      { label: 'AG-07: Export Planner', path: '/roadmap', icon: Compass, badge: null },
    ],
  },
  {
    title: 'TRADE & POLICY',
    items: [
      { label: 'Trade Policy Advisor', path: '/trade-policies', icon: BookOpen, badge: null },
      { label: 'Notifications', path: '/notifications', icon: Bell, badge: '6' },
    ],
  },
  {
    title: 'ACCOUNT & SETTINGS',
    items: [
      { label: 'Settings', path: '/settings', icon: Settings, badge: null },
      { label: 'Profile', path: '/profile', icon: User, badge: null },
    ],
  },
];

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();

  return (
    <motion.aside
      className={cn(
        'fixed left-0 top-0 h-full z-40 flex flex-col',
        'bg-surface-overlay backdrop-blur-md border-r border-base select-none shadow-xs',
        'transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
        collapsed ? 'w-[68px]' : 'w-[250px]'
      )}
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-base bg-transparent">
        <NavLink to="/" className="flex items-center gap-3 overflow-hidden">
          <div className="relative w-8 h-8 rounded-xl bg-gradient-to-br from-[#1746D2] via-[#2563EB] to-[#60A5FA] flex items-center justify-center shrink-0 shadow-xs border border-blue-400/30">
            <Compass size={18} className="text-primary" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 border border-medium" />
          </div>

          {!collapsed && (
            <div className="flex flex-col truncate">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-extrabold text-primary tracking-tight leading-none">
                  EXPORTease
                </span>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-indigo-950/50 text-indigo-400 border border-indigo-900/50">
                  AI
                </span>
              </div>
              <span className="text-[10px] text-muted tracking-wide font-medium mt-0.5">
                AI Export Assistant
              </span>
            </div>
          )}
        </NavLink>
      </div>

      {/* Primary Categorized Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden p-2.5 space-y-4 scrollbar-none">
        {navCategories.map((cat, catIndex) => (
          <motion.div
            key={cat.title}
            className="space-y-1"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO, delay: 0.12 + catIndex * 0.04 }}
          >
            {!collapsed && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-muted px-3 block mb-1">
                {cat.title}
              </span>
            )}
            {cat.items.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path === '/projects' && location.pathname.startsWith('/projects'));
              const Icon = item.icon;

              const linkContent = (
                <NavLink to={item.path}>
                  <div
                    className={cn(
                      'relative flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150',
                      'group cursor-pointer select-none',
                      isActive
                        ? 'bg-[var(--color-surface-card)] backdrop-blur-md/10 text-primary shadow-xs'
                        : 'text-muted hover:text-primary hover:bg-surface-hover'
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active-indicator"
                        className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-indigo-500"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      />
                    )}

                    <Icon
                      size={17}
                      className={cn(
                        'shrink-0 transition-transform duration-150 group-hover:scale-110',
                        isActive ? 'text-indigo-400' : 'text-[var(--color-muted)] group-hover:text-secondary'
                      )}
                    />

                    {!collapsed && (
                      <span className="truncate flex-1 font-medium">{item.label}</span>
                    )}

                    {!collapsed && item.badge && (
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-[var(--color-surface-card)] backdrop-blur-md/10 text-indigo-300 border border-base">
                        {item.badge}
                      </span>
                    )}
                  </div>
                </NavLink>
              );

              if (collapsed) {
                return (
                  <Tooltip key={item.path} content={item.label} side="right">
                    {linkContent}
                  </Tooltip>
                );
              }

              return <div key={item.path}>{linkContent}</div>;
            })}
          </motion.div>
        ))}
      </nav>

      {/* User Footer Profile */}
      <motion.div
        className="p-3 border-t border-base bg-surface-subtle"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO, delay: 0.5 }}
      >
        <NavLink to="/profile" className="flex items-center gap-3 overflow-hidden p-1.5 rounded-xl hover:bg-surface-hover transition-colors">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
            AU
          </div>
          {!collapsed && (
            <div className="flex flex-col truncate text-left">
              <span className="text-xs font-bold text-primary truncate leading-tight">Admin User</span>
              <span className="text-[10px] text-muted truncate">Export Manager</span>
            </div>
          )}
        </NavLink>
      </motion.div>

      {/* Collapse Toggle Control */}
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          'absolute -right-3 top-20 z-50',
          'w-6 h-6 rounded-full bg-surface-base border border-base shadow-sm',
          'flex items-center justify-center text-muted hover:text-primary',
          'transition-all duration-150 hover:scale-110 cursor-pointer'
        )}
      >
        {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
      </button>
    </motion.aside>
  );
}
