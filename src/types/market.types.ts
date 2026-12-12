import { Citation } from './chat.types';

export interface MarketAnalysisDTO {
  id: string;
  project_id: string;
  destination_country: string;
  product_hs_code: string;
  demand_trend: 'increasing' | 'stable' | 'decreasing';
  average_unit_price_usd: number;
  competitor_countries: string[];
  tariffs_avg_percent: number;
  market_size_usd: number;
  insights: string[];
  generated_at: string;
}

export interface MarketIntelligence {
  destination: string;
  product: string;
  summary: string;
  requirements: string[];
  opportunities: string[];
  risks: string[];
  trade_data?: { metric: string; value: number }[];
  confidence: number;
  citations: Citation[];
}
