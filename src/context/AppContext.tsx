import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  MSMEProfile,
  ExportProject,
  HSCodeRecord,
  ComplianceReport,
  TradeDocument,
  CertificationItem,
  MarketAnalysis,
  RiskDashboardData,
  ExportPlan,
  AgentNode,
  AgentTraceStep,
  ChatMessage,
} from '../types';
import {
  INITIAL_MSME_PROFILE,
  MOCK_PROJECTS,
  MOCK_HS_RECORD,
  MOCK_COMPLIANCE_REPORT,
  MOCK_TRADE_DOCUMENTS,
  MOCK_CERTIFICATIONS,
  MOCK_MARKET_ANALYSIS,
  MOCK_RISK_DASHBOARD,
  MOCK_EXPORT_PLAN,
  INITIAL_AGENT_NODES,
  INITIAL_CHAT_MESSAGES,
} from '../services/mockData';
import { agentStreamSimulator } from '../services/agentStreamSimulator';
import { ToastMessage } from '../components/ui/Toast';

export interface AppContextType {
  // Theme
  theme: 'dark' | 'light';
  toggleTheme: () => void;

  // Auth
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;

  // MSME Profile
  profile: MSMEProfile;
  updateProfile: (updated: Partial<MSMEProfile>) => void;

  // Projects
  projects: ExportProject[];
  activeProject: ExportProject | null;
  activeProjectId: string;
  setActiveProjectId: (id: string) => void;
  createProject: (newProj: Omit<ExportProject, 'id' | 'createdAt' | 'updatedAt' | 'readinessScore'>) => string;
  updateProject: (id: string, fields: Partial<ExportProject>) => void;

  // Domain Data
  hsRecord: HSCodeRecord;
  setHsRecord: React.Dispatch<React.SetStateAction<HSCodeRecord>>;
  complianceReport: ComplianceReport;
  tradeDocuments: TradeDocument[];
  updateDocumentStatus: (id: string, status: TradeDocument['status']) => void;
  certifications: CertificationItem[];
  updateCertStatus: (id: string, status: CertificationItem['status']) => void;
  marketAnalysis: MarketAnalysis;
  riskData: RiskDashboardData;
  exportPlan: ExportPlan;
  togglePlanTask: (milestoneId: string, taskId: string) => void;

  // Live Agent Execution
  agentNodes: AgentNode[];
  traceSteps: AgentTraceStep[];
  isAgentRunning: boolean;
  agentProgressPct: number;
  runAgentAnalysis: (customParams?: { productName: string; country: string; incoterm: string; valueUSD: number }) => void;
  stopAgentAnalysis: () => void;

  // AI Chat
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;
  clearChat: () => void;

  // Toast Notifications
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;

  // Command Palette
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('exportai_theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('exportai_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const login = (_email: string) => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  // Profile & Projects
  const [profile, setProfile] = useState<MSMEProfile>(INITIAL_MSME_PROFILE);
  const [projects, setProjects] = useState<ExportProject[]>(MOCK_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState<string>('proj-101');

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0] || null;

  const updateProfile = (updated: Partial<MSMEProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
    addToast({ title: 'Profile Updated', description: 'MSME business details saved successfully.', type: 'success' });
  };

  const createProject = (newProjData: Omit<ExportProject, 'id' | 'createdAt' | 'updatedAt' | 'readinessScore'>) => {
    const newId = `proj-${Date.now().toString().slice(-4)}`;
    const newProj: ExportProject = {
      ...newProjData,
      id: newId,
      status: 'analyzing',
      readinessScore: 82,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setProjects((prev) => [newProj, ...prev]);
    setActiveProjectId(newId);
    addToast({ title: 'Export Project Created', description: `${newProj.title} initialized.`, type: 'success' });
    return newId;
  };

  const updateProject = (id: string, fields: Partial<ExportProject>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...fields, updatedAt: new Date().toISOString().split('T')[0] } : p))
    );
  };

  // Domain state
  const [hsRecord, setHsRecord] = useState<HSCodeRecord>(MOCK_HS_RECORD);
  const [complianceReport] = useState<ComplianceReport>(MOCK_COMPLIANCE_REPORT);
  const [tradeDocuments, setTradeDocuments] = useState<TradeDocument[]>(MOCK_TRADE_DOCUMENTS);
  const [certifications, setCertifications] = useState<CertificationItem[]>(MOCK_CERTIFICATIONS);
  const [marketAnalysis] = useState<MarketAnalysis>(MOCK_MARKET_ANALYSIS);
  const [riskData] = useState<RiskDashboardData>(MOCK_RISK_DASHBOARD);
  const [exportPlan, setExportPlan] = useState<ExportPlan>(MOCK_EXPORT_PLAN);

  const updateDocumentStatus = (id: string, status: TradeDocument['status']) => {
    setTradeDocuments((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status, lastGeneratedAt: new Date().toISOString() } : d))
    );
    addToast({ title: 'Document Status Updated', description: `Document marked as ${status}.`, type: 'info' });
  };

  const updateCertStatus = (id: string, status: CertificationItem['status']) => {
    setCertifications((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    addToast({ title: 'Certification Milestone Updated', description: `Status changed to ${status}.`, type: 'info' });
  };

  const togglePlanTask = (milestoneId: string, taskId: string) => {
    setExportPlan((prev) => {
      const updatedMilestones = prev.milestones.map((m) => {
        if (m.id !== milestoneId) return m;
        const updatedTasks = m.tasks.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t));
        const completedCount = updatedTasks.filter((t) => t.completed).length;
        const progressPct = Math.round((completedCount / updatedTasks.length) * 100);
        return {
          ...m,
          tasks: updatedTasks,
          progressPct,
          status: (progressPct === 100 ? 'completed' : progressPct > 0 ? 'in_progress' : 'pending') as any,
        };
      });
      return { ...prev, milestones: updatedMilestones };
    });
  };

  // Live Agent state
  const [agentNodes, setAgentNodes] = useState<AgentNode[]>(INITIAL_AGENT_NODES);
  const [traceSteps, setTraceSteps] = useState<AgentTraceStep[]>([]);
  const [isAgentRunning, setIsAgentRunning] = useState<boolean>(false);
  const [agentProgressPct, setAgentProgressPct] = useState<number>(100);

  const runAgentAnalysis = (customParams?: {
    productName: string;
    country: string;
    incoterm: string;
    valueUSD: number;
  }) => {
    const params = customParams || {
      productName: activeProject ? activeProject.productName : 'Organic Moringa Powder',
      country: activeProject ? activeProject.destinationCountry : 'Germany',
      incoterm: activeProject ? activeProject.incoterm : 'CIF',
      valueUSD: activeProject ? activeProject.shipmentValueUSD : 85000,
    };

    setTraceSteps([]);
    setIsAgentRunning(true);
    setAgentProgressPct(0);

    setAgentNodes((prev) =>
      prev.map((node) => ({
        ...node,
        status: node.id === 'agent-orchestrator' ? 'running' : 'idle',
        currentAction: node.id === 'agent-orchestrator' ? 'Starting workflow orchestration...' : 'Waiting for delegation',
      }))
    );

    addToast({
      title: 'Agent Orchestration Started',
      description: 'Executing 6-stage AI compliance & tariff pipeline...',
      type: 'agent',
    });

    agentStreamSimulator.runPipeline(
      params,
      ({ step, progressPct, activeAgentId }) => {
        setTraceSteps((prev) => [step, ...prev]);
        setAgentProgressPct(progressPct);

        setAgentNodes((prev) =>
          prev.map((node) => {
            if (node.id === activeAgentId) {
              return {
                ...node,
                status: 'running',
                currentAction: step.content,
                tokensProcessed: (node.tokensProcessed || 0) + step.tokensUsed,
                latencyMs: step.latencyMs,
              };
            }
            return node;
          })
        );
      },
      () => {
        setIsAgentRunning(false);
        setAgentProgressPct(100);
        setAgentNodes((prev) =>
          prev.map((node) => ({
            ...node,
            status: 'completed',
            currentAction: 'Execution verified successfully',
          }))
        );
        addToast({
          title: 'Trade Analysis Synthesized',
          description: 'All compliance, tariff, and document checks finalized.',
          type: 'success',
        });
      }
    );
  };

  const stopAgentAnalysis = () => {
    agentStreamSimulator.stop();
    setIsAgentRunning(false);
    addToast({ title: 'Analysis Halted', description: 'Agent pipeline execution paused.', type: 'warning' });
  };

  // AI Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);

  const sendChatMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text,
    };

    setChatMessages((prev) => [...prev, userMsg]);

    // Simulated multi-agent contextual reply
    setTimeout(() => {
      let replyText = `I have analyzed your query regarding "${text}". `;
      let agentRole: any = 'Master Orchestrator';

      if (text.toLowerCase().includes('landed cost') || text.toLowerCase().includes('cost')) {
        agentRole = 'Risk & Landed Cost Agent';
        replyText = `Based on current freight rates from Nhava Sheva (INNSA) to Hamburg (DEHAM), the estimated landed cost is **$9.45 / kg** (FOB price: $8.50 + Ocean freight: $0.32 + German VAT: 7% reduced foodstuff + Port terminal handling: $0.08). The projected MSME gross margin is **58.4%**.`;
      } else if (text.toLowerCase().includes('hs code') || text.toLowerCase().includes('tariff') || text.toLowerCase().includes('rodtep')) {
        agentRole = 'HS Tariff Classifier';
        replyText = `For Organic Moringa Leaf Powder, the verified 8-digit classification is **HS 0910.99.19** (Edible botanical extracts & powders). Under DGFT FTP 2023, you are eligible for **2.5% RoDTEP export remission benefits** with zero Indian export cess.`;
      } else if (text.toLowerCase().includes('certif') || text.toLowerCase().includes('eu') || text.toLowerCase().includes('traces')) {
        agentRole = 'Sanctions & Policy Screener';
        replyText = `To import organic goods into Germany, you require: 1) APEDA Tracenet Transaction Certificate, 2) Electronic Certificate of Inspection (COI) on the EU TRACES-NT portal, 3) NABL lab assay verifying Ethylene Oxide (ETO) < 0.05 mg/kg, and 4) German LUCID packaging registration (VerpackG).`;
      } else {
        replyText += `Our agentic pipeline has validated the trade parameters for your active project. Destination import duties are 0.0% under EU GSP, all sanctions databases cleared with zero matches, and your export documentation bundle is ready for review.`;
      }

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        agentRole,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: replyText,
        citations: [
          { title: 'DGFT ITC(HS) 2023 Schedule 2', source: 'Directorate General of Foreign Trade' },
          { title: 'EU Regulation (EU) 2018/848 on Organic Production', source: 'European Commission Official Journal' },
        ],
        suggestedFollowUps: [
          'Generate electronic Certificate of Inspection (COI) draft',
          'Simulate shipping delay impact via Cape of Good Hope',
          'View 8-digit HS Code duty breakdown',
        ],
      };

      setChatMessages((prev) => [...prev, assistantMsg]);
    }, 650);
  };

  const clearChat = () => {
    setChatMessages(INITIAL_CHAT_MESSAGES);
  };

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast = { ...toast, id };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      dismissToast(id);
    }, toast.duration || 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Command palette
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        isAuthenticated,
        login,
        logout,
        profile,
        updateProfile,
        projects,
        activeProject,
        activeProjectId,
        setActiveProjectId,
        createProject,
        updateProject,
        hsRecord,
        setHsRecord,
        complianceReport,
        tradeDocuments,
        updateDocumentStatus,
        certifications,
        updateCertStatus,
        marketAnalysis,
        riskData,
        exportPlan,
        togglePlanTask,
        agentNodes,
        traceSteps,
        isAgentRunning,
        agentProgressPct,
        runAgentAnalysis,
        stopAgentAnalysis,
        chatMessages,
        sendChatMessage,
        clearChat,
        toasts,
        addToast,
        dismissToast,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
