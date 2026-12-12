import { useState, useCallback } from 'react';
import { ChatMessage } from '@/types';

// Mock implementation simulating WebSocket behavior for the conversational AI
export const useChatSocket = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      agentRole: 'Nexus Orchestrator (Trade Agent OS)',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: 'Hello! I am your AI Cross-Border Trade Advisor. I can analyze 8-digit HS Code classification, DGFT export policy checks, EU TRACES organic certificates, Landed Cost models, or RoDTEP export remission claims. What trade workflow would you like to explore?',
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = useCallback((text: string, language: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate backend processing and response
    setTimeout(() => {
      const isInsufficient = text.toLowerCase().includes('what is the meaning of life') || text.toLowerCase().includes('unknown');
      
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        agentRole: isInsufficient ? 'Fallback Orchestrator' : 'HS Tariff Classifier Subagent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: isInsufficient 
          ? `I'm sorry, I don't have enough verified trade data in my current context to answer that accurately.`
          : `For your query regarding "${text.substring(0, 20)}...", here is what I found. The verified classification is **HS 0910.99.19** (Other Herbal extracts & powders). Basic Indian Export Duty is 0.0% with a **2.5% RoDTEP export rebate benefit**. EU GSP tariff is 0.0% subject to APEDA Tracenet COI compliance.`,
        insufficientEvidence: isInsufficient,
        confidence: isInsufficient ? 0.3 : 0.96,
        citations: isInsufficient ? [] : [
          {
            authority: 'DGFT / CBIC',
            reference: 'ITC(HS) 2023 Schedule 2 Export Policy / Item 1892',
            title: 'Export Policy for Dried Edible Botanical Leaf Powders',
            excerpt: 'Goods under HS 0910.99.19 are classified as FREE for export subject to APEDA NPOP organic residue testing.',
            relevanceScore: 0.96
          }
        ],
        warnings: isInsufficient ? [] : ['Ensure organic NPOP scope certificate is valid at time of export.']
      };
      
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1500);
  }, []);

  return { messages, isTyping, sendMessage };
};
