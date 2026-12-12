import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCertificationStore } from '@/stores/certificationStore';
import { CertificationCard } from '@/components/certifications';
import { Loader2, ShieldCheck, AlertCircle, ShieldAlert } from 'lucide-react';
import { Alert } from '@/components/ui';

export const CertificationsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { certifications, isLoading, error, fetchCertifications } = useCertificationStore();

  useEffect(() => {
    if (projectId) {
      fetchCertifications(projectId);
    }
  }, [projectId, fetchCertifications]);

  if (isLoading && certifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted">
        <Loader2 className="animate-spin mb-4" size={32} />
        <p>Analyzing product and destination to determine required certifications...</p>
      </div>
    );
  }

  if (error && certifications.length === 0) {
    return (
      <Alert variant="danger" title="Error Fetching Certifications" icon={<AlertCircle />}>
        {error}
      </Alert>
    );
  }

  const hasNotIdentified = certifications.length === 1 && certifications[0].status === 'NOT_IDENTIFIED';

  if (!isLoading && (certifications.length === 0 || hasNotIdentified)) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted max-w-lg mx-auto text-center">
        <ShieldCheck className="mb-4 text-emerald-700/50" size={56} />
        <h3 className="text-xl font-bold text-secondary mb-2">No Special Certifications Identified</h3>
        <p className="text-sm">
          Based on the current HS Code and destination market, the AI has not identified any mandatory additional certifications beyond standard customs and commercial documents.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="border-b border-subtle pb-4">
        <h1 className="text-2xl font-black text-primary flex items-center gap-2">
          <ShieldAlert className="text-brand-400" /> Compliance Certifications
        </h1>
        <p className="text-sm text-muted mt-1">
          Specialized licenses, product certificates, and regulatory approvals required for market entry.
        </p>
      </div>

      <div className="space-y-4">
        {certifications.map((cert) => (
          <CertificationCard key={cert.id} cert={cert} />
        ))}
      </div>
    </div>
  );
};
