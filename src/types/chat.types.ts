export interface Citation {
  authority: string;
  reference: string;
  title: string;
  excerpt: string;
  relevanceScore?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  agentRole?: string;
  timestamp: string;
  text: string;
  citations?: Citation[];
  confidence?: number;
  warnings?: string[];
  insufficientEvidence?: boolean;
}
