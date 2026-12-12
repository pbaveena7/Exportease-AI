import React, { useState } from 'react';
import { FileText, CheckCircle2, Upload, AlertCircle, Clock, FileCheck2, ChevronRight, X, ExternalLink } from 'lucide-react';
import { ExportDocument, DocStatus, DocRequirementLevel } from '@/types';
import { Card, Badge, Button, Progress, Modal } from '@/components/ui';

// DocumentProgress
export const DocumentProgress: React.FC<{ documents: ExportDocument[] }> = ({ documents }) => {
  const mandatoryDocs = documents.filter(d => d.requirement_level === 'MANDATORY');
  const verifiedMandatory = mandatoryDocs.filter(d => d.status === 'VERIFIED').length;
  
  const percentage = mandatoryDocs.length > 0 ? Math.round((verifiedMandatory / mandatoryDocs.length) * 100) : 0;
  
  return (
    <Card className="p-6 border-subtle bg-surface-elevated/50 backdrop-blur-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-lg font-bold text-primary flex items-center gap-2">
            <FileCheck2 className="text-brand-400" /> Documentation Readiness
          </h3>
          <p className="text-sm text-muted mt-1">Completion of mandatory compliance and commercial paperwork.</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-black text-primary">{percentage}%</div>
          <div className="text-xs text-muted uppercase tracking-wider">{verifiedMandatory} of {mandatoryDocs.length} Mandatory Verified</div>
        </div>
      </div>
      <Progress value={percentage} color={percentage === 100 ? 'success' : 'brand'} className="h-2" />
    </Card>
  );
};

// DocumentStatus Dropdown (Mocking a simple toggle here for UX, though usually it's a select)
export const DocumentStatusAction: React.FC<{ status: DocStatus; onChange: (status: DocStatus) => void; isUpdating?: boolean }> = ({ status, onChange, isUpdating }) => {
  if (status === 'VERIFIED') {
    return <Badge variant="success" leftIcon={<CheckCircle2 size={12} />}>Verified</Badge>;
  }
  if (status === 'UPLOADED') {
    return (
      <Button size="sm" variant="outline" className="border-blue-500/50 text-blue-400 hover:bg-blue-500/10 text-xs py-1 h-auto" onClick={() => onChange('VERIFIED')} isLoading={isUpdating}>
        Verify Document
      </Button>
    );
  }
  
  return (
    <Button size="sm" variant="primary" className="text-xs py-1 h-auto" leftIcon={<Upload size={14} />} onClick={() => onChange('UPLOADED')} isLoading={isUpdating}>
      Upload
    </Button>
  );
};

// DocumentCard
export const DocumentCard: React.FC<{ 
  document: ExportDocument; 
  onStatusChange: (id: string, status: DocStatus) => void;
  onViewDetails: (doc: ExportDocument) => void;
}> = ({ document, onStatusChange, onViewDetails }) => {
  
  const getLevelBadge = (level: DocRequirementLevel) => {
    switch (level) {
      case 'MANDATORY': return <Badge variant="danger" size="sm">Mandatory</Badge>;
      case 'CONDITIONAL': return <Badge variant="warning" size="sm">Conditional</Badge>;
      case 'RECOMMENDED': return <Badge variant="info" size="sm">Recommended</Badge>;
    }
  };

  const getStatusIcon = (status: DocStatus) => {
    switch (status) {
      case 'VERIFIED': return <CheckCircle2 className="text-emerald-500" size={20} />;
      case 'UPLOADED': return <FileText className="text-blue-500" size={20} />;
      case 'PENDING': return <Clock className="text-amber-500" size={20} />;
      case 'NOT_AVAILABLE': return <AlertCircle className="text-slate-600" size={20} />;
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-subtle bg-surface-elevated/40 rounded-xl hover:bg-surface-hover/40 transition-colors group">
      <div className="flex items-start gap-4">
        <div className="mt-0.5">{getStatusIcon(document.status)}</div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-bold text-primary">{document.name}</h4>
            {getLevelBadge(document.requirement_level)}
          </div>
          <p className="text-sm text-muted line-clamp-1 max-w-xl">{document.reason}</p>
          <button onClick={() => onViewDetails(document)} className="text-xs text-brand-400 hover:text-brand-300 mt-2 flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
            View Requirements & Citations <ChevronRight size={14} />
          </button>
        </div>
      </div>
      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 min-w-[120px]">
        <DocumentStatusAction status={document.status} onChange={(s) => onStatusChange(document.id, s)} />
        <span className="text-[10px] uppercase tracking-wider text-muted font-mono">
          {document.status.replace('_', ' ')}
        </span>
      </div>
    </div>
  );
};

// DocumentChecklist
export const DocumentChecklist: React.FC<{ 
  documents: ExportDocument[]; 
  onStatusChange: (id: string, status: DocStatus) => void;
}> = ({ documents, onStatusChange }) => {
  const [selectedDoc, setSelectedDoc] = useState<ExportDocument | null>(null);

  // Group by category
  const grouped = documents.reduce((acc, doc) => {
    if (!acc[doc.category]) acc[doc.category] = [];
    acc[doc.category].push(doc);
    return acc;
  }, {} as Record<string, ExportDocument[]>);

  const categories = Object.keys(grouped);

  return (
    <div className="space-y-8">
      {categories.map(category => (
        <div key={category} className="space-y-3">
          <h3 className="text-sm font-bold text-secondary uppercase tracking-widest pl-2 border-l-2 border-brand-500">
            {category}
          </h3>
          <div className="space-y-2">
            {grouped[category].map(doc => (
              <DocumentCard 
                key={doc.id} 
                document={doc} 
                onStatusChange={onStatusChange} 
                onViewDetails={setSelectedDoc} 
              />
            ))}
          </div>
        </div>
      ))}

      {/* Document Details Drawer/Modal */}
      {selectedDoc && (
        <Modal
          isOpen={!!selectedDoc}
          onClose={() => setSelectedDoc(null)}
          title="Document Requirements"
        >
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-primary">{selectedDoc.name}</h3>
                <Badge variant={selectedDoc.requirement_level === 'MANDATORY' ? 'danger' : 'info'}>{selectedDoc.requirement_level}</Badge>
              </div>
              <p className="text-sm text-muted bg-surface-elevated p-4 rounded-lg border border-subtle">
                {selectedDoc.reason}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Governing Authority</h4>
              <div className="flex items-center gap-2 text-sm text-primary bg-surface-hover/50 px-3 py-2 rounded-md border border-medium">
                <ExternalLink size={14} className="text-brand-400" />
                {selectedDoc.authority}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Legal Citation</h4>
              <div className="bg-[#0D1117] border border-subtle rounded-lg p-4 text-sm space-y-2 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-brand-500"></div>
                <div className="font-mono text-xs text-brand-400 mb-2">{selectedDoc.citation.reference}</div>
                <div className="font-semibold text-primary">{selectedDoc.citation.title}</div>
                <div className="text-muted italic text-xs leading-relaxed border-t border-subtle pt-2 mt-2">
                  "{selectedDoc.citation.excerpt}"
                </div>
              </div>
            </div>
            
            <div className="flex justify-end pt-4">
              <Button variant="ghost" onClick={() => setSelectedDoc(null)}>Close</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
