import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useExportPlanStore } from '@/stores/exportPlanStore';
import { ExportPlanTimeline } from '@/components/export-plan';
import { Loader2, Map, AlertCircle, Printer } from 'lucide-react';
import { Alert, Button, Progress } from '@/components/ui';

export const ExportPlanPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { planData, isLoading, error, fetchExportPlan } = useExportPlanStore();

  useEffect(() => {
    if (projectId) {
      fetchExportPlan(projectId);
    }
  }, [projectId, fetchExportPlan]);

  if (isLoading && !planData) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted">
        <Loader2 className="animate-spin mb-4" size={32} />
        <p>Generating your comprehensive export roadmap...</p>
      </div>
    );
  }

  if (error && !planData) {
    return (
      <Alert variant="danger" title="Export Plan Error" icon={<AlertCircle />}>
        {error}
      </Alert>
    );
  }

  if (!planData) {
    return null;
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="border-b border-subtle pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-primary flex items-center gap-2 print:text-black">
            <Map className="text-brand-400 print:text-black" size={32} /> Master Export Plan
          </h1>
          <p className="text-sm text-muted mt-2 max-w-xl print:text-gray-700">
            Your end-to-end roadmap for market entry. This plan is continuously updated by the AI multi-agent system based on your progress.
          </p>
        </div>
        
        <div className="flex flex-col gap-3 sm:w-64">
          <Button 
            variant="outline" 
            leftIcon={<Printer size={16} />} 
            className="w-full print:hidden" 
            onClick={() => window.print()}
          >
            Print Roadmap
          </Button>
          <div className="bg-surface-elevated/50 p-3 rounded-lg border border-subtle print:border-black print:bg-transparent">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-muted uppercase print:text-black">Overall Progress</span>
              <span className="text-sm font-black text-brand-400 print:text-black">{planData.completion_percentage}%</span>
            </div>
            <Progress value={planData.completion_percentage} color="brand" className="h-1.5" />
          </div>
        </div>
      </div>

      <ExportPlanTimeline phases={planData.phases} />
    </div>
  );
};
