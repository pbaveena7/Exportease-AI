# EXPORTease AI — Frontend Architecture Specification

> **System Overview**: EXPORTease AI is an enterprise-grade AI-powered trade intelligence & cross-border compliance operating system built for Indian Micro, Small, and Medium Enterprises (MSMEs). It bridges Indian exporters with global markets through multi-agent AI workflows, verified RAG compliance engines, real-time tariff calculations, customs document synthesis, and geopolitical risk forecasting.

---

## 1. Architectural Philosophy & Principles

1. **Zero Business Logic Duplication**:
   - The frontend acts strictly as a reactive presentation, state orchestration, and streaming event consumer.
   - All regulatory validations (ITC-HS rules, DGFT export policy, SCOMET dual-use checks, RoDTEP/RoSCTL rates, duty calculations, sanctions screening) are executed upstream by **SET 3 (FastAPI)**, **SET 2 (Verified RAG)**, and **SET 1 (Multi-Agent System)**.
   - The UI visualizes confidence intervals, provides human-in-the-loop overrides, renders citations, and manages streaming execution traces.

2. **Event-Driven Asynchronous & Streaming Core**:
   - High-latency AI pipelines (deep multi-agent research, document synthesis, tariff analysis) stream real-time thought chains, tool invocations, and DAG state updates via **WebSockets** and **Server-Sent Events (SSE)**.
   - REST (Axios) handles standard CRUD operations, authentication, profile sync, and deterministic dataset queries.

3. **Strict Domain-Driven Typing**:
   - End-to-end type safety between FastAPI OpenAPI contracts and frontend TypeScript domain models (`src/types/`).
   - Discriminated unions for WebSocket agent trace events, compliance statuses, document states, and API error envelopes.

4. **Modular Feature & Component Topology**:
   - Component organization mapped directly to business domains (`dashboard`, `agents`, `compliance`, `documents`, `certifications`, `market`, `risk`, `export-plan`).
   - Shared atomic UI components isolated from domain-specific widgets.

---

## 2. Technology Stack & Dependencies

| Layer | Technology | Rationale & Responsibility |
| :--- | :--- | :--- |
| **Framework & Core** | React 18.3+ / 19, TypeScript 5.7+ | Strict static typing, concurrent rendering, error boundaries |
| **Build Tooling** | Vite 6.x | Instant HMR, ESM bundling, path alias resolution (`@/*`) |
| **Styling & Design System** | Tailwind CSS v3/v4 + Vanilla Design Tokens | Utility-first CSS, custom Obsidian dark & clean light themes, micro-animations, glassmorphism |
| **Routing** | React Router v6.28+ (Data APIs) | Nested routes, route loaders, layout wrappers, auth guards |
| **HTTP Client** | Axios | Interceptors for JWT auth, refresh token rotation, global error envelopes, retry policies |
| **Real-time Streaming** | Native WebSocket + EventSource (SSE) | Multi-agent DAG execution tracing, streaming LLM chat tokens, live notifications |
| **State Management** | Zustand | Lightweight, decoupled stores (`authStore`, `projectStore`, `agentTraceStore`, `chatStore`, `uiStore`) |
| **Data Visualization** | Recharts + Lucide Icons | Responsive SVG charts (duty breakdown, risk radar, landed cost comparison, market share) |
| **Testing** | Vitest + React Testing Library | Component isolation testing, store state transitions, mock WebSocket streams |

---

## 3. Directory Layout Specification

```
frontend/
├── public/
│   ├── favicon.svg
│   └── locales/
├── src/
│   ├── assets/                     # Brand graphics, icons, country flags, empty state illustrations
│   ├── components/
│   │   ├── layout/                 # AppShell, Sidebar, Header, Breadcrumbs, CommandPalette, NotificationCenter
│   │   ├── dashboard/              # ReadinessScoreCard, ActiveProjectsGrid, QuickActionDeck, ComplianceAlertBanner
│   │   ├── agents/                 # AgentDagVisualizer, AgentNodeCard, ThoughtTimeline, ToolCallInspector, TokenMetrics
│   │   ├── compliance/             # PolicyBadge, SanctionCheckRadar, DestinationRuleMatrix, DualUseChecker
│   │   ├── documents/              # DocChecklistTable, DocPreviewModal, GenerationProgress, SignatureStatus
│   │   ├── certifications/         # CertRoadmap, IssuingBodyCard, LUCIDStepTracker, LabAssayCard
│   │   ├── market/                 # LandedCostCalculator, DemandTrendChart, CompetitorPriceTable, FTABenefitCard
│   │   ├── risk/                   # GeopoliticalRadar, FXHedgeCalculator, RouteDisruptionMap, RiskHeatmap
│   │   ├── export-plan/            # NinetyDayTimeline, MilestoneKanban, TaskChecklist, ExportPlanSummary
│   │   └── ui/                     # Primitives: Button, Badge, Card, Modal, Drawer, Tabs, Progress, Table, Tooltip
│   ├── pages/
│   │   ├── auth/                   # LoginPage.tsx, RegisterPage.tsx, OnboardingPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── ProfilePage.tsx
│   │   ├── NewAnalysisPage.tsx
│   │   ├── AgentTracePage.tsx
│   │   ├── ChatPage.tsx
│   │   ├── HSClassificationPage.tsx
│   │   ├── ComplianceReportPage.tsx
│   │   ├── DocumentsPage.tsx
│   │   ├── CertificationsPage.tsx
│   │   ├── MarketAnalysisPage.tsx
│   │   ├── RiskDashboardPage.tsx
│   │   └── ExportPlanPage.tsx
│   ├── hooks/                      # useWebSocket, useAgentStream, useAuth, useProject, useDebounce, useMediaQuery
│   ├── services/
│   │   ├── api/                    # axiosInstance.ts, endpoints.ts
│   │   ├── auth.service.ts         # Login, register, token refresh, MSME IEC verify
│   │   ├── project.service.ts      # Project CRUD, analysis triggers
│   │   ├── agent.service.ts        # WebSocket connection manager, trace emitter
│   │   ├── rag.service.ts          # Citation retrieval, regulatory document query
│   │   ├── compliance.service.ts   # Policy screening, sanctions lookups
│   │   └── documents.service.ts    # Trade document generation & download
│   ├── stores/                     # authStore.ts, projectStore.ts, agentTraceStore.ts, chatStore.ts, uiStore.ts
│   ├── types/                      # api.types.ts, agent.types.ts, compliance.types.ts, trade.types.ts, document.types.ts
│   ├── utils/                      # currency.ts, formatters.ts, validation.ts, storage.ts, cn.ts
│   ├── constants/                  # navigation.ts, incoterms.ts, exportBodies.ts, apiRoutes.ts
│   ├── App.tsx                     # Top-level RouterProvider, ToastContainer, ThemeProvider
│   └── main.tsx                    # React DOM entry point
├── tests/
│   ├── unit/
│   └── integration/
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
└── package.json
```

---

## 4. Layer Integration Architecture (SET 1, SET 2, SET 3)

```mermaid
flowchart TD
    subgraph Frontend["EXPORTease AI Frontend (React + TS + Zustand)"]
        UI[Views & Interactive Components]
        Store[Zustand Stores]
        API_Client[Axios Client with JWT Interceptor]
        WS_Client[WebSocket & SSE Manager]
    end

    subgraph SET_3["SET 3: FastAPI Core & PostgreSQL"]
        Auth_API["/api/v1/auth & /msme/profile"]
        Project_API["/api/v1/projects & /workflows"]
        Doc_API["/api/v1/documents/generate"]
        DB[(PostgreSQL + pgvector)]
    end

    subgraph SET_2["SET 2: Verified RAG Engine"]
        RAG_API["/api/v1/rag/query & /citations"]
        Vector_Store[(DGFT FTP, WCO ITC-HS, EU TRACES)]
    end

    subgraph SET_1["SET 1: Multi-Agent Orchestrator"]
        WS_Stream["/ws/agent-trace & /ws/chat"]
        Agents["Orchestrator, HS Classifier, Sanction Screener, Tariff Agent"]
    end

    UI --> Store
    Store --> API_Client
    Store --> WS_Client

    API_Client -->|REST: Auth / CRUD| Auth_API
    API_Client -->|REST: Workflow Triggers| Project_API
    API_Client -->|REST: Doc Templates / PDF| Doc_API
    API_Client -->|REST: Legal Citations| RAG_API

    WS_Client -->|WebSocket: Live DAG & Token Streams| WS_Stream
    WS_Stream --> Agents
    RAG_API --> Vector_Store
    Project_API --> DB
```

---

## 5. State Management & Data Flow Architecture

### 5.1 Store Responsibilities

1. **`authStore`**:
   - Manages access/refresh tokens, authenticated user payload, MSME profile state (IEC number, GSTIN, RCMC status, AEO tier).
   - Syncs with local storage / session storage with automatic token expiry checks.

2. **`projectStore`**:
   - Maintains the active export project context (Target Country, Incoterms, HSN Code, Shipment Value, Readiness Score).
   - Manages projects list, project creation wizard state, and switching between projects.

3. **`agentTraceStore`**:
   - Manages real-time multi-agent execution graphs.
   - Buffers incoming WebSocket events (`thought`, `tool_call`, `tool_result`, `delegation`, `final_output`).
   - Calculates real-time token metrics, latency per agent, and visual DAG active node transitions.

4. **`chatStore`**:
   - Maintains chat message history, streaming chunk reassembly, RAG citation tooltips, and action cards.

5. **`uiStore`**:
   - Controls theme (`dark` / `light`), mobile sidebar toggle, active drawers, modals, toast queue, and global command palette (`Ctrl+K`).

---

## 6. Real-Time WebSocket & Streaming Protocol

### Message Structure: Agent Execution Event
```typescript
export interface WSAgentEvent {
  event_id: string;
  project_id: string;
  timestamp: string;
  agent: {
    id: 'orchestrator' | 'hs_classifier' | 'sanction_screener' | 'tariff_optimizer' | 'doc_synth' | 'risk_radar';
    name: string;
    role: string;
  };
  type: 'agent_start' | 'thought' | 'tool_call' | 'tool_result' | 'agent_delegation' | 'token_stream' | 'agent_complete' | 'pipeline_finished' | 'error';
  payload: {
    text?: string;
    tool_name?: string;
    tool_input?: Record<string, any>;
    tool_output?: Record<string, any>;
    confidence_score?: number;
    tokens_delta?: number;
    latency_ms?: number;
  };
}
```

---

## 7. Security, Resilience & Performance

1. **Authentication & Session Resilience**:
   - HTTP-only cookie support with fallback Bearer token authorization header.
   - Axios response interceptor for `401 Unauthorized` with automatic queuing and single-flight token refresh.
2. **WebSocket Auto-Reconnect**:
   - Exponential backoff reconnect strategy (1s, 2s, 4s, 8s max 30s) with heartbeat ping/pong keepalive.
3. **Optimized Bundle & Code Splitting**:
   - Lazy loading for all route-level pages using `React.lazy()` and `Suspense`.
   - Chunk splitting in Vite for `vendor-react`, `vendor-charts`, and `vendor-icons`.
4. **Accessibility (a11y)**:
   - Full keyboard navigation, ARIA landmarks, modal focus-trapping, high-contrast semantic indicators for compliance alerts.
