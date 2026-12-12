import { Citation } from './chat.types';

export interface CertificationDTO {
  id: string;
  project_id: string;
  name: string;
  authority: string;
  status: 'required' | 'optional' | 'acquired';
  description: string;
  acquisition_cost_usd?: number;
  estimated_time_days?: number;
}

export type CertStatus = 'REQUIRED' | 'CONDITIONAL' | 'NOT_IDENTIFIED' | 'REVIEW_REQUIRED';

export interface CertificationRequirement {
  id: string;
  name: string;
  status: CertStatus;
  type: 'REQUIRED' | 'CONDITIONAL';
  reason: string;
  issuing_authority: string;
  evidence: string;
  confidence: number;
  citations: Citation[];
}
