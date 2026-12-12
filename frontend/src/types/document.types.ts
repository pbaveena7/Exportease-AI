// ============================================================================
// TRADE DOCUMENTS & CERTIFICATIONS TYPES
// ============================================================================

export type TradeDocumentType =
  | 'Commercial Invoice'
  | 'Packing List'
  | 'Certificate of Origin (CoO)'
  | 'Shipping Bill'
  | 'Bill of Lading'
  | 'Air Waybill'
  | 'Phytosanitary Certificate'
  | 'Fumigation Certificate'
  | 'EU TRACES Certificate of Inspection';

export interface TradeDocumentDTO {
  id: string;
  project_id: string;
  document_type: TradeDocumentType;
  title: string;
  mandatory: boolean;
  status: 'draft' | 'generated' | 'verified' | 'requires_signature';
  issuing_body: string;
  deadline: string;
  raw_payload: Record<string, any>;
  pdf_download_url?: string;
  last_updated: string;
}

export interface CertificationRequirementDTO {
  id: string;
  name: string;
  issuing_authority: string;
  target_regions: string[];
  mandatory_for_market: boolean;
  estimated_cost_usd: number;
  estimated_lead_days: number;
  description: string;
  audit_steps: string[];
  status: 'not_started' | 'in_progress' | 'certified';
}
