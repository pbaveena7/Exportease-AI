import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, Lock, Cpu, TrendingUp } from 'lucide-react';
import { Button, Card, Badge, CircularProgress } from '@/components/ui';

export const LandingPage: React.FC = () => {
  return (
    <div className="space-y-16 py-4">
      {/* Hero Section */}
      <section className="relative text-center max-w-4xl mx-auto space-y-6 pt-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
          <Sparkles size={14} className="text-brand-400" />
          <span>Autonomous AI Trade Operating System for Indian MSMEs</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-primary tracking-tight leading-[1.1]">
          Export to Global Markets with <span className="agent-gradient-text">Zero Compliance Friction</span>
        </h1>

        <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Powered by a 6-stage Multi-Agent AI system, verified DGFT/WCO RAG engine, automated 8-digit
          HS code classification, and instant customs document synthesis.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a href="/new-analysis">
            <Button size="lg" variant="agent" rightIcon={<ArrowRight size={18} />}>
              Start Free Export Analysis
            </Button>
          </a>
          <a href="/showcase">
            <Button size="lg" variant="outline" leftIcon={<Sparkles size={18} />}>
              Explore Design System
            </Button>
          </a>
        </div>

        {/* Feature Highlights Pills */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 size={16} className="text-emerald-400" />
            DGFT FTP 2023–28 Synced
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={16} className="text-brand-400" />
            100% SCOMET & Sanctions Screened
          </span>
          <span className="flex items-center gap-1.5">
            <Lock size={16} className="text-purple-400" />
            Zero Business Logic In Frontend
          </span>
        </div>
      </section>

      {/* Live System Preview Card */}
      <section className="max-w-5xl mx-auto">
        <Card className="p-6 md:p-8 bg-surface-elevated/90 border border-medium shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-subtle pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="agent" dot pulse>
                    Active Simulation
                  </Badge>
                  <span className="text-xs text-muted font-mono">Germany (DEHAM) • CIF Incoterms</span>
                </div>
                <h3 className="text-lg font-bold text-primary">
                  Organic Certified Moringa Leaf Powder (10 MT)
                </h3>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-xs text-muted font-medium">Export Readiness</div>
                  <div className="text-xl font-bold font-mono text-emerald-400">94 / 100</div>
                </div>
                <CircularProgress value={94} size={54} strokeWidth={6} variant="agent" showPercentage={false} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-surface/80 border border-subtle">
                <div className="text-xs text-muted mb-1">Locked 8-Digit HS Code</div>
                <div className="text-base font-bold font-mono text-brand-400">0910.99.19</div>
                <div className="text-[11px] text-emerald-400 mt-1 font-semibold">98.4% Confidence • GRI 1</div>
              </div>
              <div className="p-4 rounded-xl bg-surface/80 border border-subtle">
                <div className="text-xs text-muted mb-1">Export Policy & SCOMET</div>
                <div className="text-base font-bold text-emerald-400">FREE / Zero Sanctions</div>
                <div className="text-[11px] text-muted mt-1">5 Global Lists Cleared</div>
              </div>
              <div className="p-4 rounded-xl bg-surface/80 border border-subtle">
                <div className="text-xs text-muted mb-1">RoDTEP Incentive Value</div>
                <div className="text-base font-bold font-mono text-purple-400">$2,125.00</div>
                <div className="text-[11px] text-muted mt-1">2.5% Rebate on FOB Value</div>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Architecture Pillars Grid */}
      <section className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-primary">
            Powered by 3 Integrated Autonomous Subsystems
          </h2>
          <p className="text-muted text-sm max-w-xl mx-auto">
            Consuming SET 1 Multi-Agent System, SET 2 Verified RAG, and SET 3 FastAPI & PostgreSQL.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 space-y-4 hoverable">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Cpu size={24} />
            </div>
            <h4 className="text-base font-bold text-primary">SET 1: Multi-Agent AI System</h4>
            <p className="text-xs text-muted leading-relaxed">
              Real-time DAG coordination with 6 specialized subagents: Nexus Orchestrator, TariffX Classifier,
              SanctionWatch Sentinel, FTA Optimizer, Customs DocuSynth, and Risk Radar.
            </p>
          </Card>

          <Card className="p-6 space-y-4 hoverable">
            <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
              <ShieldCheck size={24} />
            </div>
            <h4 className="text-base font-bold text-primary">SET 2: Verified Trade RAG</h4>
            <p className="text-xs text-muted leading-relaxed">
              Vector retrieval indexing DGFT Foreign Trade Policy 2023–28, WCO HS 2022 Nomenclature,
              CBIC Customs tariffs, and EU TRACES requirements with verifiable legal citations.
            </p>
          </Card>

          <Card className="p-6 space-y-4 hoverable">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <TrendingUp size={24} />
            </div>
            <h4 className="text-base font-bold text-primary">SET 3: FastAPI & Workflows</h4>
            <p className="text-xs text-muted leading-relaxed">
              PostgreSQL + pgvector core managing MSME profiles, IEC validations, project tracking,
              electronic shipping bill generation, and 90-day export realization roadmaps.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
};
