import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDocumentStore } from '@/stores/documentStore';
import { DocumentChecklist, DocumentProgress } from '@/components/documents';
import { Loader2, FileCheck2, AlertCircle } from 'lucide-react';
import { Alert } from '@/components/ui';

export const DocumentsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { documents, isLoading, error, fetchDocuments, updateDocumentStatus } = useDocumentStore();

  useEffect(() => {
    if (projectId) {
      fetchDocuments(projectId);
    } else {
      // Fallback for global demo view
      fetchDocuments('demo-project');
    }
  }, [projectId, fetchDocuments]);

  const handleStatusChange = (docId: string, status: any) => {
    if (projectId) {
      updateDocumentStatus(projectId, docId, status);
    }
  };

  if (isLoading && documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted">
        <Loader2 className="animate-spin mb-4" size={32} />
        <p>Analyzing compliance rules and extracting documentation requirements...</p>
      </div>
    );
  }

  if (error && documents.length === 0) {
    return (
      <Alert variant="danger" title="Error Fetching Documents" icon={<AlertCircle />}>
        {error}
      </Alert>
    );
  }

  if (!isLoading && documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted">
        <FileCheck2 className="mb-4 text-slate-700" size={48} />
        <h3 className="text-xl font-bold text-secondary mb-2">No Documents Required</h3>
        <p className="max-w-md text-center">The Document Agent has not identified any mandatory documentation requirements for this export flow yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="border-b border-subtle pb-4">
        <h1 className="text-2xl font-black text-primary flex items-center gap-2">
          <FileCheck2 className="text-brand-400" /> Export Documentation
        </h1>
        <p className="text-sm text-muted mt-1">
          Complete verified checklist of all required shipping, commercial, and compliance documentation.
        </p>
      </div>

      <DocumentProgress documents={documents} />

      <DocumentChecklist 
        documents={documents} 
        onStatusChange={handleStatusChange} 
      />
    </div>
  );
};
