import React from 'react';
import { CertificationRequirement, CertStatus } from '@/types';
import { Card, Badge, CitationCard, Button } from '@/components/ui';
import { ShieldAlert, ShieldCheck, HelpCircle, FileWarning, ExternalLink } from 'lucide-react';

export const CertStatusBadge: React.FC<{ status: CertStatus, confidence: number }> = ({ status, confidence }) => {
  if (confidence < 0.7 && status !== 'NOT_IDENTIFIED') {
    return <Badge variant="warning" leftIcon={<FileWarning size={14} />}>Review Required</Badge>;
  }

  switch (status) {
    case 'REQUIRED':
      return <Badge variant="danger" leftIcon={<ShieldAlert size={14} />}>Required</Badge>;
    case 'CONDITIONAL':
      return <Badge variant="warning" leftIcon={<HelpCircle size={14} />}>Conditional</Badge>;
    case 'NOT_IDENTIFIED':
      return <Badge variant="default" leftIcon={<ShieldCheck size={14} />}>Not Identified</Badge>;
    case 'REVIEW_REQUIRED':
      return <Badge variant="warning" leftIcon={<FileWarning size={14} />}>Review Required</Badge>;
    default:
      return null;
  }
};

export const CertificationCard: React.FC<{ cert: CertificationRequirement }> = ({ cert }) => {
  return (
    <Card className="p-6 border-subtle bg-surface-elevated/40 relative overflow-hidden">
      <div className={`absolute top-0 left-0 w-1.5 h-full ${
        cert.status === 'REQUIRED' ? 'bg-red-500' :
        cert.status === 'CONDITIONAL' ? 'bg-amber-500' :
        cert.status === 'REVIEW_REQUIRED' || cert.confidence < 0.7 ? 'bg-orange-500' :
        'bg-slate-600'
      }`} />
      
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pl-4">
        <div className="flex-1 space-y-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-bold text-primary">{cert.name}</h3>
              <CertStatusBadge status={cert.status} confidence={cert.confidence} />
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted bg-surface-hover/50 w-fit px-2 py-1 rounded border border-medium mb-3">
              <ExternalLink size={14} className="text-brand-400" />
              <span>Authority: <span className="text-primary">{cert.issuing_authority}</span></span>
            </div>
            
            <p className="text-secondary leading-relaxed text-sm">
              {cert.reason}
            </p>
          </div>

          <div className="pt-4 border-t border-subtle">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-3">Supporting Evidence & Citations</h4>
            <p className="text-sm text-muted mb-4">{cert.evidence}</p>
            <div className="space-y-3">
              {cert.citations.map((cit, idx) => (
                <CitationCard
                  key={idx}
                  authority={cit.authority}
                  reference={cit.reference}
                  title={cit.title}
                  excerpt={cit.excerpt}
                  relevanceScore={cert.confidence}
                />
              ))}
            </div>
          </div>
        </div>
        
        <div className="w-full md:w-64 shrink-0 bg-surface p-4 rounded-lg border border-subtle space-y-4">
          <div>
            <div className="text-xs text-muted uppercase font-bold mb-1">AI Confidence</div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-surface-hover rounded-full overflow-hidden">
                <div 
                  className={`h-full ${cert.confidence > 0.85 ? 'bg-emerald-500' : cert.confidence > 0.6 ? 'bg-amber-500' : 'bg-red-500'}`}
                  style={{ width: `${cert.confidence * 100}%` }}
                />
              </div>
              <span className="text-sm font-mono text-secondary">{(cert.confidence * 100).toFixed(0)}%</span>
            </div>
          </div>
          <Button variant="primary" className="w-full">
            Apply / Learn More
          </Button>
        </div>
      </div>
    </Card>
  );
};
