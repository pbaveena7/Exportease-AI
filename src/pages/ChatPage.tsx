import React, { useState } from 'react';
import { Send, Sparkles, Bot, User, BookOpen } from 'lucide-react';
import { Button, Input, Card, Badge, CitationCard } from '@/components/ui';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  agentRole?: string;
  timestamp: string;
  text: string;
  citation?: {
    authority: string;
    reference: string;
    title: string;
    excerpt: string;
  };
}

export const ChatPage: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'assistant',
      agentRole: 'Nexus Orchestrator (Trade Agent OS)',
      timestamp: '23:10',
      text: 'Hello! I am your AI Cross-Border Trade Advisor. I can analyze 8-digit HS Code classification, DGFT export policy checks, EU TRACES organic certificates, Landed Cost models, or RoDTEP export remission claims. What trade workflow would you like to explore?',
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: String(Date.now()),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: input,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const assistantMsg: Message = {
        id: String(Date.now() + 1),
        sender: 'assistant',
        agentRole: 'HS Tariff Classifier Subagent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: `For Organic Moringa Leaf Powder destined for Germany (Hamburg), the verified classification is **HS 0910.99.19** (Other Herbal extracts & powders). Basic Indian Export Duty is 0.0% with a **2.5% RoDTEP export rebate benefit**. EU GSP tariff is 0.0% subject to APEDA Tracenet COI compliance.`,
        citation: {
          authority: 'DGFT / CBIC',
          reference: 'ITC(HS) 2023 Schedule 2 Export Policy / Item 1892',
          title: 'Export Policy for Dried Edible Botanical Leaf Powders',
          excerpt: 'Goods under HS 0910.99.19 are classified as FREE for export subject to APEDA NPOP organic residue testing.',
        },
      };
      setMessages((prev) => [...prev, assistantMsg]);
    }, 600);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-4 max-w-5xl mx-auto">
      {/* Chat Header */}
      <div className="flex items-center justify-between pb-3 border-b border-subtle">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
            <Sparkles size={20} />
          </div>
          <div>
            <h2 className="text-base font-bold text-primary flex items-center gap-2">
              <span>AI Trade & Compliance Advisor</span>
              <Badge variant="agent" size="sm" dot pulse>
                Live Multi-Agent
              </Badge>
            </h2>
            <p className="text-xs text-muted">
              Contextual reasoning powered by SET 1 Multi-Agent System & SET 2 Verified RAG
            </p>
          </div>
        </div>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-lg bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-purple-300 text-xs shrink-0 mt-1">
                <Bot size={18} />
              </div>
            )}

            <div className={`space-y-2 max-w-2xl ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              {msg.agentRole && (
                <div className="text-[11px] font-bold text-brand-400 flex items-center gap-1.5">
                  <span>{msg.agentRole}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-muted font-mono">{msg.timestamp}</span>
                </div>
              )}

              <Card
                className={`p-4 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-brand-600/25 border-brand-500/40 text-primary'
                    : 'bg-surface-elevated/90 border-subtle text-primary'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {msg.citation && (
                  <div className="mt-3 pt-3 border-t border-subtle">
                    <CitationCard
                      authority={msg.citation.authority}
                      reference={msg.citation.reference}
                      title={msg.citation.title}
                      excerpt={msg.citation.excerpt}
                      relevanceScore={0.96}
                    />
                  </div>
                )}
              </Card>
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-brand-600/30 border border-brand-500/40 flex items-center justify-center text-brand-300 text-xs shrink-0 mt-1">
                <User size={18} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Box */}
      <form onSubmit={handleSend} className="flex gap-2 pt-2">
        <Input
          placeholder="Ask anything (e.g., Calculate landed cost in Germany, explain RoDTEP 2.5% benefits, check EU TRACES rules)..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" variant="agent" size="md" leftIcon={<Send size={16} />}>
          Send Query
        </Button>
      </form>
    </div>
  );
};
