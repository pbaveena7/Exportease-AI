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
    | 'DRAFT'
    | 'ANALYZING'
    | 'IN_PROGRESS'
    | 'REVIEW_REQUIRED'
    | 'COMPLETED'
    | 'FAILED'
    | 'ARCHIVED';
  readiness_score: number;
  completion_percentage: number;
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  created_at: string;
  updated_at: string;
}

export interface CreateProjectPayload {
  title: string;
  product_id: string;
  destination_country: string;
  incoterm: string;
  shipping_mode: string;
  shipment_value_usd: number;
  quantity_units: number;
  target_dispatch_date: string;
}
