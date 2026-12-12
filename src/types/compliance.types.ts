import { Citation } from './chat.types';

export type RequirementStatus = 'VERIFIED' | 'CONDITIONAL' | 'REVIEW REQUIRED' | 'INSUFFICIENT EVIDENCE';
export type RequirementType = 'MANDATORY' | 'CONDITIONAL';

export interface ComplianceRequirement {
  id: string;
  title: string;
  type: RequirementType;
  status: RequirementStatus;
  explanation: string;
  authority: string;
  confidence: number;
  citation: Citation;
}

export interface ComplianceRestriction {
  id: string;
  title: string;
  severity: 'HIGH' | 'CRITICAL';
  explanation: string;
  authority: string;
  citation: Citation;
}

export interface ComplianceAuthority {
  id: string;
  name: string;
  jurisdiction: string;
  description: string;
}

export interface ComplianceReportResult {
  overall_status: RequirementStatus;
  requirements: ComplianceRequirement[];
  restrictions: ComplianceRestriction[];
  authorities: ComplianceAuthority[];
  licenses_required: string[];
  exceptions: string[];
  certifications: string[];
}
