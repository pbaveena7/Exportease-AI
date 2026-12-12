// ============================================================================
// COMPLIANCE, SANCTIONS & REGULATORY TYPES
// ============================================================================

import { RagCitation } from './rag.types';

export type ExportPolicyStatus = 'Free' | 'Restricted' | 'Prohibited' | 'SCOMET';

export interface SanctionsScreeningDTO {
  passed: boolean;
  screened_watchlists: string[];
  matches_found_count: number;
  risk_score: number;
  details?: string;
}

export interface DestinationRequirementItem {
  id: string;
  rule_title: string;
  category: 'SPS' | 'TBT' | 'Labeling' | 'Customs' | 'Packaging';
  regulatory_body: string;
  requirement_summary: string;
  mandatory: boolean;
  status: 'compliant' | 'warning' | 'action_required';
  citations: RagCitation[];
}

export interface ComplianceReportDTO {
  id: string;
  project_id: string;
  export_policy: ExportPolicyStatus;
  dgft_notification_reference: string;
  dual_use_scomet_assessment: {
    is_dual_use: boolean;
    scomet_category?: string;
    analysis: string;
  };
  sanctions_screening: SanctionsScreeningDTO;
  destination_rules: DestinationRequirementItem[];
  packaging_labeling_mandates: {
    languages: string[];
    required_markings: string[];
    country_of_origin_statement: string;
    recycling_symbols: string[];
  };
  executive_summary: string;
  generated_at: string;
}
