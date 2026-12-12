// ============================================================================
// TRADE, TARIFF & HS CLASSIFICATION DOMAIN TYPES
// ============================================================================

import { RagCitation } from './rag.types';

export interface DutyBreakdownDTO {
  basic_customs_duty_pct: number;
  igst_pct: number;
  export_cess_pct: number;
  destination_import_duty_pct: number;
  destination_vat_pct: number;
  rodtep_rate_pct: number;
  rosctl_rate_pct: number;
  free_trade_agreement_notes?: string;
}

export interface HSCodeClassificationDTO {
  code: string;
  formatted_code: string;
  chapter_title: string;
  heading_title: string;
  subheading_title: string;
  national_tariff_item: string;
  description: string;
  confidence_score: number;
  gri_classification_rationale: string;
  duty_breakdown: DutyBreakdownDTO;
  citations: RagCitation[];
  alternative_classifications: {
    code: string;
    description: string;
    confidence_score: number;
  }[];
}

export interface LandedCostSimulationDTO {
  fob_unit_price_usd: number;
  freight_per_unit_usd: number;
  marine_insurance_per_unit_usd: number;
  cif_unit_cost_usd: number;
  destination_customs_duty_usd: number;
  destination_vat_usd: number;
  terminal_handling_charges_usd: number;
  total_landed_cost_usd: number;
  suggested_retail_price_usd: number;
  estimated_gross_margin_pct: number;
}
