import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import CommandPalette from './CommandPalette';
import { AIStrategyExperience } from '../strategy';
import { SourceDrawer } from '../evidence';
import { EvidenceProvider } from '../../context/EvidenceContext';
import { useTheme } from '../../context/ThemeContext';
import { pageVariants } from '../../components/animations';

const SIDEBAR_EXPANDED = 250;
const SIDEBAR_COLLAPSED = 68;

export default function AppShell() {
  const location = useLocation();
  const { theme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [strategyModalOpen, setStrategyModalOpen] = useState(false);

  // Background particles
  const particles = React.useMemo(
    () => Array.from({ length: 15 }, (_, i) => ({
      id: i,
      style: {
        width: `${3 + Math.random() * 6}px`,
        height: `${3 + Math.random() * 6}px`,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        dur: 3 + Math.random() * 4,
        del: Math.random() * 3,
        background: i % 3 === 0 ? "rgba(251,191,36,0.5)" : i % 3 === 1 ? "rgba(59,130,246,0.4)" : "rgba(255,255,255,0.2)",
      },
    })),
    []
  );

  const sidebarWidth = collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED;

  // Global Ctrl + K / Cmd + K listener
  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Global custom event listener to trigger the signature strategy experience
  useEffect(() => {
    function handleOpenStrategy() {
      setStrategyModalOpen(true);
    }
    window.addEventListener('exportease:open-strategy', handleOpenStrategy);
    return () => window.removeEventListener('exportease:open-strategy', handleOpenStrategy);
  }, []);

  return (
    <EvidenceProvider>
      <div className="relative min-h-screen text-[var(--text-primary)] flex flex-col font-sans selection:bg-[#1746D2] selection:text-primary overflow-hidden">
        
        {/* ── Background Layer ── */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          {theme === 'cinematic-dark' && (
            <>
              <img src="/login_bg.jpg" alt="" className="w-full h-full object-cover" style={{ filter: "brightness(0.35) saturate(1.1)" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(110deg, rgba(5,10,30,0.95) 0%, rgba(5,10,30,0.7) 50%, rgba(5,10,30,0.5) 100%)" }} />
              <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)" }} />
              {particles.map((p) => (
                <motion.div
                  key={p.id}
                  className="absolute rounded-full pointer-events-none"
                  style={p.style}
                  animate={{ y: [0, -30, 0], opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
                  transition={{ duration: p.style.dur, repeat: Infinity, delay: p.style.del, ease: "easeInOut" }}
                />
              ))}
            </>
          )}
          {theme === 'ocean-blue' && (
            <div className="absolute inset-0" style={{ background: "radial-gradient(circle at top right, #0F315E, #03132B)" }} />
          )}
          {theme === 'emerald-forest' && (
            <div className="absolute inset-0" style={{ background: "radial-gradient(circle at top left, #053b28, #021a12)" }} />
          )}
          {theme === 'executive-slate' && (
            <div className="absolute inset-0" style={{ background: "radial-gradient(circle at top, #1e293b, #0f172a)" }} />
          )}
          {theme === 'enterprise-light' && (
            <div className="absolute inset-0 bg-[#FAFAFA]" />
          )}
          {theme === 'corporate-light' && (
            <div className="absolute inset-0 bg-[#f1f5f9]" />
          )}
        </div>

        {/* ── Main App Content (Z-10 so it's above bg) ── */}
        <div className="relative z-10 flex w-full min-h-screen">
          {/* Collapsible Left Navigation */}
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((c) => !c)}
        />

        {/* Fixed Top Header */}
        <TopBar
          sidebarWidth={sidebarWidth}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        />

        {/* Global Command Palette */}
        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
        />

        {/* Verified Regulatory Evidence Drawer (Global) */}
        <SourceDrawer />

        {/* AI Strategy Generation Experience Modal */}
        <AIStrategyExperience
          isOpen={strategyModalOpen}
          onClose={() => setStrategyModalOpen(false)}
        />

        {/* Main Workspace View */}
        <main
          style={{ marginLeft: sidebarWidth }}
          className="flex-1 min-h-screen pt-16 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
        >
          <div className="p-5 sm:p-7 max-w-[1600px] mx-auto w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                variants={pageVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <Outlet context={{ openStrategyExperience: () => setStrategyModalOpen(true) }} />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
        </div>
      </div>
    </EvidenceProvider>
  );
}
