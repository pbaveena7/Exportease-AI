// ============================================================================
// SET 2: VERIFIED RAG SYSTEM CONTRACTS
// ============================================================================

export interface RagCitation {
  id: string;
  source_title: string;
  document_reference: string;
  authority: 'DGFT' | 'CBIC' | 'WCO' | 'European Commission' | 'US Customs' | 'WTO';
  publication_date: string;
  excerpt: string;
  relevance_score: number;
  source_url?: string;
}

export interface VerifiedRagQueryRequest {
  query: string;
  context_tags: ('itc_hs' | 'dgft_policy' | 'scomet' | 'eu_traces' | 'us_fda' | 'lucid_packaging')[];
  top_k?: number;
  min_confidence_threshold?: number;
}

export interface VerifiedRagQueryResponse {
  answer: string;
  confidence: number;
  is_verified: boolean;
  citations: RagCitation[];
  cross_referenced_sources_count: number;
}
