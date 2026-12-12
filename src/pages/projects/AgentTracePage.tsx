import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShieldCheck, FileText, Globe2, AlertTriangle, Briefcase, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button, Alert, Card } from '@/components/ui';
import { useAgentSocket } from '@/hooks/useAgentSocket';
import { AgentProgress, AgentTrace } from '@/components/agents';

export const AgentTracePage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const resolvedProjectId = projectId || 'demo-project';

  const { events, connectionStatus, retryConnection } = useAgentSocket(resolvedProjectId);

  // Auto scroll to bottom
  const logsEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [events]);

  // Check if final agent is completed
  const isComplete = events.some(e => e.agent === 'Export Planner Agent' && e.status === 'COMPLETED');

  if (!resolvedProjectId) return <div>Invalid Project ID</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header & Connection Status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-subtle pb-4">
        <div>
          <h1 className="text-3xl font-black text-primary flex items-center gap-2">
            <Sparkles className="text-brand-400" /> Live Agent Traces
          </h1>
          <p className="text-sm text-muted mt-1 font-mono">
            Project ID: <span className="text-secondary">{projectId}</span>
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-elevated border border-subtle text-xs font-medium font-mono">
            {connectionStatus === 'CONNECTED' ? (
              <><span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span><span className="text-emerald-400">CONNECTED</span></>
            ) : connectionStatus === 'CONNECTING' ? (
              <><RefreshCw size={12} className="animate-spin text-amber-400" /><span className="text-amber-400">CONNECTING...</span></>
            ) : (
              <><span className="w-2 h-2 rounded-full bg-red-500" /><span className="text-red-400">DISCONNECTED</span></>
            )}
          </div>
          {connectionStatus === 'DISCONNECTED' && (
            <Button variant="outline" size="sm" onClick={retryConnection}>
              Retry Connection
            </Button>
          )}
        </div>
      </div>

      {/* Completion Banner */}
      {isComplete && (
        <Card className="p-6 border-emerald-500/30 bg-emerald-950/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 size={24} className="text-emerald-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-emerald-400">EXPORT ANALYSIS COMPLETE</h2>
                <p className="text-sm text-muted mt-1">
                  The multi-agent pipeline has successfully synthesized all compliance, risk, and logistical data.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:flex gap-2 w-full md:w-auto">
              <Button variant="outline" onClick={() => navigate(`/projects/${projectId}/compliance`)} icon={ShieldCheck}>Compliance</Button>
              <Button variant="outline" onClick={() => navigate(`/projects/${projectId}/documents`)} icon={FileText}>Documents</Button>
              <Button variant="outline" onClick={() => navigate(`/projects/${projectId}/market`)} icon={Globe2}>Market</Button>
              <Button variant="outline" onClick={() => navigate(`/projects/${projectId}/risk`)} icon={AlertTriangle}>Risk</Button>
              <Button variant="primary" onClick={() => navigate(`/projects/${projectId}/export-plan`)} icon={Briefcase}>Final Plan</Button>
            </div>
          </div>
        </Card>
      )}

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Column: Progress Sequence */}
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <AgentProgress events={events} />
            <Alert variant="info" className="mt-4 text-xs" title="Autonomous Orchestration">
              Agents operate independently. HS Classification and Compliance must complete before Documentation begins. Risk and Market run in parallel.
            </Alert>
          </div>
        </div>
        
        {/* Right Column: Live Terminal */}
        <div className="lg:col-span-3">
          <AgentTrace events={events} />
        </div>
        
      </div>
    </div>
  );
};
