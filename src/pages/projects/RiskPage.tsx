import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useRiskStore } from '@/stores/riskStore';
import { RiskScore, RiskCategoryCard } from '@/components/risk';
import { Loader2, ShieldAlert, AlertCircle } from 'lucide-react';
import { Alert } from '@/components/ui';
import { RiskCategoryName } from '@/types';

export const RiskPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { riskData, isLoading, error, fetchRiskAnalysis } = useRiskStore();

  useEffect(() => {
    if (projectId) {
      fetchRiskAnalysis(projectId);
    } else {
      fetchRiskAnalysis('demo-project');
    }
  }, [projectId, fetchRiskAnalysis]);

  if (isLoading && !riskData) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted">
        <Loader2 className="animate-spin mb-4" size={32} />
        <p>Analyzing global risk intelligence data...</p>
      </div>
    );
  }

  if (error && !riskData) {
    return (
      <Alert variant="danger" title="Risk Data Error" icon={<AlertCircle />}>
        {error}
      </Alert>
    );
  }

  if (!riskData) {
    return null;
  }

  const categoryKeys = Object.keys(riskData.categories) as RiskCategoryName[];

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="border-b border-subtle pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-primary flex items-center gap-2">
            <ShieldAlert className="text-brand-400" /> Comprehensive Risk Analysis
          </h1>
          <p className="text-sm text-muted mt-1">
            Enterprise-grade assessment across 7 operational and strategic vectors.
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs text-muted uppercase font-bold mb-1">AI Confidence</div>
          <div className="text-xl font-mono text-primary">{(riskData.confidence * 100).toFixed(0)}%</div>
        </div>
      </div>

      <RiskScore profile={riskData} />

      <div className="space-y-6 mt-8">
        <h3 className="text-sm font-bold uppercase tracking-widest text-muted mb-4 pl-2 border-l-2 border-brand-500">Risk Vectors</h3>
        {categoryKeys.map((catKey) => {
          const cat = riskData.categories[catKey];
          const factors = riskData.factors.filter(f => f.category === catKey);
          
          return (
            <RiskCategoryCard 
              key={catKey} 
              category={catKey} 
              score={cat.score} 
              level={cat.level} 
              factors={factors} 
            />
          );
        })}
      </div>
    </div>
  );
};
