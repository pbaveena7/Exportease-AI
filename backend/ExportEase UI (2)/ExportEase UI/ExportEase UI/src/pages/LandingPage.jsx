import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass, ArrowRight, Sparkles, ShieldCheck, CheckCircle2,
  FileCheck, Globe, Users, TrendingUp, DollarSign,
  Scale, BookOpen, Layers
} from 'lucide-react';
import { RollingWorldHero } from '../components/3d';
import { Button, Card, Badge } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { AgentTrace } from '../components/intelligence';
import {
  fadeInDown,
  fadeInUp,
  blurIn,
  scaleIn,
  staggerContainer,
  staggerItem,
  viewportOnce,
  EASE_OUT_EXPO,
} from '../components/animations';

export default function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const { theme } = useTheme();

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

  const handleStartAnalysis = () => {
    navigate('/projects/turmeric-germany');
  };

  const handleExplorePlatform = () => {
    navigate('/agents');
  };

  return (
    <motion.div
      className="relative min-h-screen text-[var(--text-primary)] flex flex-col font-sans overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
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

      {/* Top Navbar — slides down on load */}
      <motion.header
        className="relative z-40 sticky top-0 bg-[var(--surface-overlay)] backdrop-blur-md border-b border-[var(--border-base)]"
        variants={fadeInDown}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO, delay: 0.1 }}
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#1746D2] via-[#2563EB] to-[#60A5FA] flex items-center justify-center text-primary shadow-md">
              <Compass size={18} />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-extrabold text-primary tracking-tight">EXPORTease</span>
              <span className="text-[10px] font-mono font-bold bg-blue-900/40 text-blue-300 px-1.5 py-0.2 rounded border border-blue-700/50">
                AI
              </span>
            </div>
          </motion.div>

          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO, delay: 0.18 }}
          >
            {isAuthenticated ? (
              <>
                <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
                  Dashboard
                </Button>
                <Button variant="ghost" size="sm" onClick={() => navigate('/projects')}>
                  Projects
                </Button>
                <Button variant="ghost" size="sm" onClick={() => navigate('/agents')}>
                  AI Agents
                </Button>
                <Button variant="ghost" size="sm" onClick={() => navigate('/sources')}>
                  Verified Sources
                </Button>
                <Button variant="ghost" size="sm" onClick={logout}>
                  Sign Out
                </Button>
                <Button variant="primary" size="sm" onClick={handleStartAnalysis}>
                  Launch Workspace
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => navigate('/agents')}>
                  AI Agents
                </Button>
                <Button variant="ghost" size="sm" onClick={() => navigate('/sources')}>
                  Verified Sources
                </Button>
                <Button variant="primary" size="sm" onClick={() => navigate('/login')}>
                  Sign In
                </Button>
              </>
            )}
          </motion.div>
        </div>
      </motion.header>

      {/* Signature Rolling World Hero — blur-in reveal */}
      <motion.div
        variants={blurIn}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.15 }}
      >
        <RollingWorldHero
          onStartAnalysis={handleStartAnalysis}
          onExplorePlatform={handleExplorePlatform}
        />
      </motion.div>

      {/* Core Enterprise Architecture Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        {/* Section heading — blur+fade reveal on scroll */}
        <motion.div
          className="text-center max-w-3xl mx-auto space-y-3"
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={staggerItem}>
            <Badge variant="primary" size="sm" dot>Enterprise Trade Architecture</Badge>
          </motion.div>
          <motion.h2
            className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight"
            variants={staggerItem}
          >
            An Autonomous Export Operating System Built for Indian MSMEs
          </motion.h2>
          <motion.p
            className="text-sm text-secondary leading-relaxed"
            variants={staggerItem}
          >
            Eliminate cross-border uncertainty with end-to-end statutory validation, multi-agent AI orchestration, and auditable official evidence.
          </motion.p>
        </motion.div>

        {/* 7-Agent Trace Demonstration — scale reveal on scroll */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <Card className="p-6 bg-surface-base backdrop-blur-xl border-base shadow-lg space-y-4">
            <AgentTrace />
          </Card>
        </motion.div>

        {/* Feature Grid — staggered card reveal */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer(0.12, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={staggerItem}>
            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
              whileTap={{ scale: 0.985 }}
            >
              <Card className="p-6 bg-surface-subtle border-white/5 space-y-3 hover:border-indigo-500/50 transition-all h-full backdrop-blur-sm">
                <div className="p-3 rounded-xl bg-blue-950/50 text-blue-400 w-fit border border-blue-900/50">
                  <Scale size={22} />
                </div>
                <h3 className="text-base font-bold text-primary">Official Statutory Authority RAG</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Every HS recommendation and duty-free concession is backed by citations from DGFT notifications, CBIC tariff schedules, and bilateral FTAs like India-UAE CEPA.
                </p>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div variants={staggerItem}>
            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
              whileTap={{ scale: 0.985 }}
            >
              <Card className="p-6 bg-surface-subtle border-white/5 space-y-3 hover:border-emerald-500/50 transition-all h-full backdrop-blur-sm">
                <div className="p-3 rounded-xl bg-emerald-950/50 text-emerald-400 w-fit border border-emerald-900/50">
                  <FileCheck size={22} />
                </div>
                <h3 className="text-base font-bold text-primary">Zero-Error Document Consistency</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Cross-validate unit pricing, Incoterms, HS codes, and container weights across Commercial Invoices, Packing Lists, and Shipping Bills in milliseconds.
                </p>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div variants={staggerItem}>
            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
              whileTap={{ scale: 0.985 }}
            >
              <Card className="p-6 bg-surface-subtle border-white/5 space-y-3 hover:border-indigo-500/50 transition-all h-full backdrop-blur-sm">
                <div className="p-3 rounded-xl bg-indigo-950/50 text-indigo-400 w-fit border border-indigo-900/50">
                  <Globe size={22} />
                </div>
                <h3 className="text-base font-bold text-primary">Destination Market Intelligence</h3>
                <p className="text-xs text-muted leading-relaxed">
                  Real-time maritime transit days, destination import appetite benchmarks, and verified corporate buyer matching tailored to Indian manufacturing capacities.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Call to Action */}
        <motion.div
          className="text-center py-8"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <Button variant="primary" size="lg" className="w-full sm:w-auto" onClick={() => navigate('/login')}>
            Start Your Export Journey Today
            <ArrowRight size={16} />
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer
        className="bg-surface-overlay backdrop-blur-md border-t border-base mt-auto py-8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between text-xs text-muted">
          <p>© 2026 EXPORTease AI. All rights reserved.</p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Enterprise API</a>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
