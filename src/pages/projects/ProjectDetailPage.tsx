import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Sparkles, ShieldCheck, Binary, FileText, ArrowRight, TrendingUp } from 'lucide-react';
import { Card, Button, Badge, Alert } from '@/components/ui';

export const ProjectDetailPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  return (
    <div className="space-y-6">
      <Alert variant="agent" title="Autonomous Multi-Agent Synthesis Synced">
        All 6 trade compliance subagents have finished cross-referencing DGFT export rules, WCO ITC-HS classification, and EU TRACES requirements for this project.
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* HS & Duty Summary */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-primary flex items-center gap-2">
              <Binary size={16} className="text-brand-400" />
              <span>8-Digit HS Code & Tariffs</span>
            </h4>
            <Badge variant="success">98.4% Confidence</Badge>
          </div>

          <div className="p-3.5 bg-surface/80 rounded-xl border border-subtle font-mono text-xs">
            <div className="text-base font-bold text-brand-400">HS 0910.99.19</div>
            <div className="text-muted mt-1">Other Herbal extracts and powders (edible botanicals)</div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 rounded-lg bg-surface/40 border border-subtle">
              <span className="text-muted">Destination Duty</span>
              <div className="font-bold text-emerald-400 font-mono">0.0% (EU GSP)</div>
            </div>
            <div className="p-2.5 rounded-lg bg-surface/40 border border-subtle">
              <span className="text-muted">RoDTEP Incentive</span>
              <div className="font-bold text-purple-400 font-mono">2.5% ($2,125)</div>
            </div>
          </div>

          <Link to={`/projects/${projectId}/hs`}>
            <Button size="sm" variant="outline" className="w-full" rightIcon={<ArrowRight size={14} />}>
              Inspect 8-Digit Duty Lines
            </Button>
          </Link>
        </Card>

        {/* Compliance Summary */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-primary flex items-center gap-2">
              <ShieldCheck size={16} className="text-emerald-400" />
              <span>Export Policy & Sanctions</span>
            </h4>
            <Badge variant="primary">Policy: FREE</Badge>
          </div>

          <div className="space-y-2 text-xs text-secondary">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface/40 border border-subtle">
              <span>SCOMET Dual-Use Check:</span>
              <strong className="text-emerald-400">Non-Dual Use (Cleared)</strong>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface/40 border border-subtle">
              <span>Global Sanctions Screening:</span>
              <strong className="text-emerald-400">0 Matches Across 5 Lists</strong>
            </div>
          </div>

          <Link to={`/projects/${projectId}/compliance`}>
            <Button size="sm" variant="outline" className="w-full" rightIcon={<ArrowRight size={14} />}>
              View Full Compliance Report
            </Button>
          </Link>
        </Card>
      </div>

      {/* Navigation Quick Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link to={`/projects/${projectId}/agents`}>
          <Card className="p-4 hoverable bg-purple-950/20 border-purple-500/30">
            <div className="text-xs font-bold text-purple-300 flex items-center gap-1.5 mb-1">
              <Sparkles size={14} />
              <span>Live Agent Trace</span>
            </div>
            <p className="text-[11px] text-muted">Inspect thought chains, tool execution times & tokens</p>
          </Card>
        </Link>
        <Link to={`/projects/${projectId}/documents`}>
          <Card className="p-4 hoverable bg-cyan-950/20 border-cyan-500/30">
            <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 mb-1">
              <FileText size={14} />
              <span>Customs Documents</span>
            </div>
            <p className="text-[11px] text-muted">Commercial Invoice, Packing List, TRACES COI template</p>
          </Card>
        </Link>
        <Link to={`/projects/${projectId}/export-plan`}>
          <Card className="p-4 hoverable bg-emerald-950/20 border-emerald-500/30">
            <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 mb-1">
              <TrendingUp size={14} />
              <span>90-Day Export Plan</span>
            </div>
            <p className="text-[11px] text-muted">Phased roadmap with actionable compliance task board</p>
          </Card>
        </Link>
      </div>
    </div>
  );
};
