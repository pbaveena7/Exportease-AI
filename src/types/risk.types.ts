import { Citation } from './chat.types';

export type RiskLevel = 'GREEN' | 'AMBER' | 'RED';
export type RiskCategoryName = 'Regulatory' | 'Documentation' | 'Product' | 'Destination' | 'Shipping' | 'Financial' | 'Data uncertainty';

export interface RiskFactor {
  id: string;
  category: RiskCategoryName;
  risk: string;
  why: string;
  evidence: string;
  recommended_action: string;
  citations: Citation[];
}

export interface RiskProfile {
  overall_score: number;
  overall_level: RiskLevel;
  categories: Record<RiskCategoryName, { score: number; level: RiskLevel }>;
  factors: RiskFactor[];
  confidence: number;
}
