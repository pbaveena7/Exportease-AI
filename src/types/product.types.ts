export interface ProductDTO {
  id: string;
  msme_id: string;
  name: string;
  description: string;
  hs_code?: string;
  category: string;
  price_usd?: number;
  weight_kg?: number;
  dimensions_cm?: { l: number; w: number; h: number };
  created_at: string;
  updated_at: string;
}

export interface CreateProductPayload {
  name: string;
  description: string;
  hs_code?: string;
  category: string;
}
