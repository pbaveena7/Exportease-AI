// ============================================================================
// AUTH TYPES — JWT Tokens, User Accounts, Roles, MSME Profile
// ============================================================================

/** User role hierarchy for EXPORTease AI */
export type UserRole = 'MSME_USER' | 'REVIEWER' | 'ADMIN';

/** JWT token pair returned by POST /api/auth/login and /api/auth/refresh */
export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: 'bearer';
  expires_in: number; // seconds until access_token expires
}

/** Authenticated user account from GET /api/auth/me */
export interface UserAccount {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  msme_id: string;
  is_active: boolean;
  email_verified: boolean;
  created_at: string;
  last_login_at?: string;
}

/** Registration payload for POST /api/auth/register */
export interface RegisterPayload {
  email: string;
  password: string;
  confirm_password: string;
  full_name: string;
  company_name: string;
  iec_number: string;
  gstin: string;
  rcmc_council: string;
}

/** Login payload for POST /api/auth/login */
export interface LoginPayload {
  email: string;
  password: string;
}

/** Forgot-password request for POST /api/auth/forgot-password */
export interface ForgotPasswordPayload {
  email: string;
}

/** Reset-password request for POST /api/auth/reset-password */
export interface ResetPasswordPayload {
  token: string;
  new_password: string;
  confirm_password: string;
}

/** MSME Business Profile from GET /api/msme/profile */
export interface MSMEProfileDTO {
  id: string;
  user_id: string;
  legal_entity_name: string;
  trade_name: string;
  iec_number: string;
  gstin: string;
  udyam_registration_no: string;
  pan: string;
  tier: 'Micro' | 'Small' | 'Medium';
  rcmc_council: string;
  rcmc_valid_until: string;
  aeo_tier: 'None' | 'AEO T1' | 'AEO T2' | 'AEO T3';
  headquarters_address: string;
  manufacturing_units: string[];
  contact_email: string;
  contact_phone: string;
  years_in_export: number;
  product_catalog: ProductCatalogItem[];
  // New fields for Export Analysis Context
  business_type?: 'sole_proprietorship' | 'partnership' | 'llp' | 'private_limited' | 'public_limited';
  operations_type?: 'manufacturing' | 'trading' | 'both';
  product_categories?: string[];
  target_markets?: string[];
  certifications?: string[];
  available_documents?: string[];
  preferred_language?: string;
}

export interface ProductCatalogItem {
  id: string;
  name: string;
  hs_code?: string;
  category?: string;
}

/** Standard API envelope returned by SET 3 FastAPI */
export interface ApiResponse<T> {
  status: 'success' | 'error';
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
}

/** Auth error shape returned by SET 3 on 4xx */
export interface AuthError {
  status: 'error';
  message: string;
  errors?: Record<string, string[]>;
  code?: string;
}

/** Export project DTO */
export interface ExportProjectDTO {
  id: string;
  msme_id: string;
  title: string;
  product_id: string;
  product_name: string;
  destination_country: string;
  destination_port: string;
  origin_port: string;
  incoterm: 'CIF' | 'FOB' | 'CFR' | 'DDP' | 'CIP' | 'EXW';
  shipping_mode: 'Ocean FCL' | 'Ocean LCL' | 'Air Cargo';
  shipment_value_usd: number;
  quantity_units: number;
  target_dispatch_date: string;
  status:
    | 'draft'
    | 'analyzing'
    | 'compliant'
    | 'requires_action'
    | 'ready_to_ship'
    | 'shipped'
    | 'completed';
  readiness_score: number;
  created_at: string;
  updated_at: string;
}
