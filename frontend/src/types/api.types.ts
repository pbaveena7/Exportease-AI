// ============================================================================
// SET 3: FASTAPI + POSTGRESQL API CONTRACTS
// ============================================================================

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  timestamp: string;
}

export interface ApiError {
  success: false;
  error_code: string;
  message: string;
  details?: Record<string, any>;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: 'Bearer';
  expires_in: number;
}

export interface UserAccount {
  id: string;
  email: string;
  full_name: string;
  role: 'exporter' | 'compliance_officer' | 'admin';
  msme_id: string;
  created_at: string;
}

export type MSMESizeTier = 'Micro' | 'Small' | 'Medium';

export interface MSMEProfileDTO {
  id: string;
  user_id: string;
  legal_entity_name: string;
  trade_name: string;
  iec_number: string;
  gstin: string;
  udyam_registration_no: string;
  pan: string;
  tier: MSMESizeTier;
  rcmc_council: 'FIEO' | 'APEDA' | 'EEPC' | 'TEXPROCIL' | 'CHEMEXCIL' | 'SPICES_BOARD';
  rcmc_valid_until: string;
  aeo_tier: 'None' | 'AEO T1' | 'AEO T2' | 'AEO T3';
  headquarters_address: string;
  manufacturing_units: string[];
  contact_email: string;
  contact_phone: string;
  years_in_export: number;
  product_catalog: ProductCatalogItemDTO[];
}

export interface ProductCatalogItemDTO {
  id: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  composition: string;
  unit_price_usd: number;
  unit_weight_kg: number;
  predicted_hsn?: string;
}

export type IncotermCode = 'EXW' | 'FCA' | 'FAS' | 'FOB' | 'CFR' | 'CIF' | 'CPT' | 'CIP' | 'DAP' | 'DPU' | 'DDP';
export type ShippingMode = 'Ocean FCL' | 'Ocean LCL' | 'Air Cargo' | 'Cross-border Road' | 'Express Courier';

export interface ExportProjectDTO {
  id: string;
  msme_id: string;
  title: string;
  product_id: string;
  product_name: string;
  destination_country: string;
  destination_port: string;
  origin_port: string;
  incoterm: IncotermCode;
  shipping_mode: ShippingMode;
  shipment_value_usd: number;
  quantity_units: number;
  target_dispatch_date: string;
  status: 'draft' | 'analyzing' | 'compliant' | 'requires_action' | 'ready_to_ship';
  readiness_score: number;
  created_at: string;
  updated_at: string;
}
