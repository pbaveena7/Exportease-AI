import { Citation } from './chat.types';

export interface HSCandidate {
  code: string;
  description: string;
  confidence: number;
  evidence: string;
  source: string;
}

export interface HSClassificationResult {
  product_name: string;
  selected_code: HSCandidate | null;
  candidates: HSCandidate[];
  overall_confidence: number;
  explanation: string;
  citations: Citation[];
}
