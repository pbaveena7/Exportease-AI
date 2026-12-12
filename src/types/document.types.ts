export interface DocumentDTO {
  id: string;
  project_id: string;
  type: 'commercial_invoice' | 'packing_list' | 'certificate_of_origin' | 'bill_of_lading' | 'customs_declaration';
  name: string;
  status: 'draft' | 'generated' | 'signed' | 'submitted';
  url?: string;
  content_data?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface GenerateDocumentPayload {
  project_id: string;
  type: string;
  template_id?: string;
  data_overrides?: Record<string, any>;
}

import { Citation } from './chat.types';

export type DocCategory = 'business documents' | 'commercial documents' | 'shipment documents' | 'customs-related documents' | 'certifications' | 'product-specific documents' | 'destination-specific documents';
export type DocStatus = 'NOT_AVAILABLE' | 'PENDING' | 'UPLOADED' | 'VERIFIED';
export type DocRequirementLevel = 'MANDATORY' | 'CONDITIONAL' | 'RECOMMENDED';

export interface ExportDocument {
  id: string;
  name: string;
  category: DocCategory;
  status: DocStatus;
  requirement_level: DocRequirementLevel;
  reason: string;
  authority: string;
  citation: Citation;
}
