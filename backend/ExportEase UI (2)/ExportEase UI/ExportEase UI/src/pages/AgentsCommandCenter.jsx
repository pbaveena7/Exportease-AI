import React, { useState } from 'react';
import {
  Sparkles, Activity, ShieldCheck, Clock, CheckCircle2,
  AlertTriangle, RefreshCw, Terminal, Layers, ArrowRight
} from 'lucide-react';
import {
  Button, Card, CardHeader, Badge, Tabs, Progress,
  ConfidenceBadge
} from '../components/ui';
import PageHeader from '../components/shared/PageHeader';
import { AgentCard, AgentTrace, AgentCommandCenter } from '../components/intelligence';
import { AI_AGENTS, LIVE_AGENT_TRACE_LOGS } from '../data/agentsData';

export default function AgentsPage() {
  const [activeTab, setActiveTab] = useState('mesh');

  const tabs = [
    { id: 'mesh', label: 'Multi-Agent Mesh Network', icon: Sparkles },
    { id: 'trace', label: 'Live Pipeline Trace', icon: Activity, badge: '7 Agents' },
    { id: 'logs', label: 'Agent Telemetry Logs', icon: Terminal, badge: `${LIVE_AGENT_TRACE_LOGS.length} Events` },
  ];

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header */}
      <PageHeader
        title="Multi-Agent Command Center"
        subtitle="7 specialized AI intelligence agents orchestrating autonomous statutory reasoning, classification, compliance, and export planning."
        icon={Sparkles}
        breadcrumb={['ExportEase', 'AI Multi-Agent System']}
        badge={<Badge variant="primary" size="sm" dot pulse>7/7 Agents Live</Badge>}
        actions={
          <Button
            variant="ai"
            size="sm"
            icon={Sparkles}
            onClick={() => window.dispatchEvent(new CustomEvent('exportease:open-strategy'))}
          >
            Trigger Full Agent Cycle
          </Button>
        }
      />

      {/* Tabs */}
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
        variant="pill"
      />

      {/* Mesh Network View */}
      {activeTab === 'mesh' && (
        <div className="space-y-6">
          <AgentCommandCenter />

          {/* Detailed 7 Agent Cards Grid */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold text-primary">Individual Agent Capabilities & Verified Citations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {AI_AGENTS.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Pipeline Trace View */}
      {activeTab === 'trace' && (
        <div className="space-y-6">
          <Card className="p-6 space-y-4">
            <AgentTrace />
          </Card>
        </div>
      )}

      {/* Logs View */}
      {activeTab === 'logs' && (
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-primary">Autonomous Reasoning Logs</h3>
            <Badge variant="navy" size="xs">Live Stream</Badge>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {LIVE_AGENT_TRACE_LOGS.map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-lg bg-surface-subtle border border-base flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="text-muted text-[11px]">{log.time}</span>
                  <span className="font-bold text-[#1746D2]">{log.agent}:</span>
                  <span className="text-secondary font-sans text-xs">{log.event}</span>
                </div>
                <Badge variant={log.status === 'success' ? 'success' : 'warning'} size="xs">
                  {log.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
