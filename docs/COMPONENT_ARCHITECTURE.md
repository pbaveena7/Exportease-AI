# EXPORTease AI — Component Architecture & Design System Specification

> **Design Objective**: Modern, high-density, accessible, and reactive component hierarchy for EXPORTease AI. Built with React + TypeScript, styled with Tailwind CSS tokens and glassmorphism, with strict separation between pure UI primitives and domain widgets.

---

## 1. Component Hierarchy & Structural Tree

```mermaid
graph TD
    App[App.tsx / AppShell] --> Layout[components/layout/]
    Layout --> Sidebar[Sidebar.tsx]
    Layout --> Header[Header.tsx]
    Layout --> Breadcrumbs[Breadcrumbs.tsx]
    Layout --> CommandPalette[CommandPalette.tsx]
    Layout --> NotificationDrawer[NotificationDrawer.tsx]

    App --> Pages[pages/]
    
    Pages --> DashboardPage[DashboardPage.tsx]
    DashboardPage --> ReadinessScoreCard[components/dashboard/ReadinessScoreCard.tsx]
    DashboardPage --> ActiveProjectsGrid[components/dashboard/ActiveProjectsGrid.tsx]
    DashboardPage --> QuickActionDeck[components/dashboard/QuickActionDeck.tsx]
    DashboardPage --> ComplianceAlertBanner[components/dashboard/ComplianceAlertBanner.tsx]

    Pages --> AgentTracePage[AgentTracePage.tsx]
    AgentTracePage --> AgentDagVisualizer[components/agents/AgentDagVisualizer.tsx]
    AgentTracePage --> ThoughtTimeline[components/agents/ThoughtTimeline.tsx]
    AgentTracePage --> ToolCallInspector[components/agents/ToolCallInspector.tsx]
    AgentTracePage --> TokenTelemetry[components/agents/TokenTelemetry.tsx]

    Pages --> HSClassificationPage[HSClassificationPage.tsx]
    HSClassificationPage --> HSTaxonomyTree[components/compliance/HSTaxonomyTree.tsx]
    HSClassificationPage --> DutyBreakdownCard[components/compliance/DutyBreakdownCard.tsx]
    HSClassificationPage --> RoDTEPCalculator[components/compliance/RoDTEPCalculator.tsx]

    Pages --> ComplianceReportPage[ComplianceReportPage.tsx]
    ComplianceReportPage --> SanctionRadar[components/compliance/SanctionRadar.tsx]
    ComplianceReportPage --> DualUseChecker[components/compliance/DualUseChecker.tsx]
    ComplianceReportPage --> ImportRulesMatrix[components/compliance/ImportRulesMatrix.tsx]

    Pages --> DocumentsPage[DocumentsPage.tsx]
    DocumentsPage --> DocChecklistTable[components/documents/DocChecklistTable.tsx]
    DocumentsPage --> DocPreviewModal[components/documents/DocPreviewModal.tsx]
    DocumentsPage --> InvoiceGenerator[components/documents/InvoiceGenerator.tsx]

    Pages --> MarketAnalysisPage[MarketAnalysisPage.tsx]
    MarketAnalysisPage --> LandedCostCalculator[components/market/LandedCostCalculator.tsx]
    MarketAnalysisPage --> DemandTrendChart[components/market/DemandTrendChart.tsx]
    MarketAnalysisPage --> CompetitorBenchmarking[components/market/CompetitorBenchmarking.tsx]

    Pages --> RiskDashboardPage[RiskDashboardPage.tsx]
    RiskDashboardPage --> GeopoliticalRadar[components/risk/GeopoliticalRadar.tsx]
    RiskDashboardPage --> FXHedgeCalculator[components/risk/FXHedgeCalculator.tsx]
    RiskDashboardPage --> RouteDisruptionCard[components/risk/RouteDisruptionCard.tsx]

    Pages --> ExportPlanPage[ExportPlanPage.tsx]
    ExportPlanPage --> NinetyDayRoadmap[components/export-plan/NinetyDayRoadmap.tsx]
    ExportPlanPage --> MilestoneKanban[components/export-plan/MilestoneKanban.tsx]
    ExportPlanPage --> TaskChecklist[components/export-plan/TaskChecklist.tsx]
```

---

## 2. Component Taxonomy & Module Matrix

### 2.1 Layout & Navigation (`components/layout/`)
| Component | Props Interface | Responsibilities |
| :--- | :--- | :--- |
| `AppShell.tsx` | `{ children: ReactNode }` | Master shell layout, responsive sidebar drawer, top header, theme class provider |
| `Sidebar.tsx` | `{ collapsed: boolean, onToggle: () => void }` | Primary navigation links, active route highlight, badge counts, project selector |
| `Header.tsx` | `{ onOpenCommand: () => void }` | Active project chip, agent status beacon, global search button (`Ctrl+K`), notifications, profile dropdown |
| `CommandPalette.tsx` | `{ isOpen: boolean, onClose: () => void }` | Fuzzy search across HS codes, projects, compliance rules, direct route actions |
| `NotificationCenter.tsx` | `{ notifications: Notification[], onDismiss: (id: string) => void }` | Slide-in drawer for real-time trade policy updates, demurrage risk alerts, agent trace notifications |

---

### 2.2 Executive Dashboard (`components/dashboard/`)
| Component | Props Interface | Responsibilities |
| :--- | :--- | :--- |
| `ReadinessScoreCard.tsx` | `{ score: number, breakdown: ScoreCategory[] }` | Circular SVG animated gauge (0–100) with category breakdown (HS, Compliance, Docs, Risk) |
| `ActiveProjectsGrid.tsx` | `{ projects: ExportProject[], onSelect: (id: string) => void }` | Cards displaying destination country flag, shipment value, transport mode, readiness progress |
| `QuickActionDeck.tsx` | `{ onAction: (actionKey: string) => void }` | Rapid action triggers ("New Analysis", "AI HS Lookup", "Generate Invoice", "Chat Advisor") |
| `ComplianceAlertBanner.tsx`| `{ alerts: ComplianceAlert[], onDismiss: (id: string) => void }` | Warning/critical callout banner for high-priority regulatory changes (e.g. EU TRACES, LUCID) |

---

### 2.3 Multi-Agent Trace & DAG (`components/agents/`)
| Component | Props Interface | Responsibilities |
| :--- | :--- | :--- |
| `AgentDagVisualizer.tsx` | `{ nodes: AgentNode[], activeAgentId: string }` | Visual execution graph showing subagent transitions (Orchestrator -> Classifier -> Sentinel -> Synth) |
| `ThoughtTimeline.tsx` | `{ steps: AgentTraceStep[], isStreaming: boolean }` | Chronological feed of agent reasoning, chain-of-thought tokens, status icons |
| `ToolCallInspector.tsx` | `{ toolName: string, input: any, output: any }` | Collapsible drawer/modal with formatted JSON syntax highlighting for tool inputs and outputs |
| `TokenTelemetry.tsx` | `{ totalTokens: number, latencyMs: number, costUSD: number }` | Real-time counter of LLM token consumption and execution latency |

---

### 2.4 HS Classification & Compliance (`components/compliance/`)
| Component | Props Interface | Responsibilities |
| :--- | :--- | :--- |
| `HSTaxonomyTree.tsx` | `{ hsCode: string, taxonomy: TaxonomyNode[] }` | Interactive tree exploring Chapter -> Heading -> Subheading -> 8-digit National Tariff Line |
| `DutyBreakdownCard.tsx` | `{ duties: DutyBreakdown }` | Recharts bar/pie breakdown of BCD, IGST, Destination Tariffs, and RoDTEP/RoSCTL rebate |
| `SanctionRadar.tsx` | `{ result: SanctionCheckResult }` | Watchlist clearance matrix (OFAC SDN, UN Consolidated, EU Sanctions, DGFT DEL) |
| `DualUseChecker.tsx` | `{ isDualUse: boolean, details: string, scometCode?: string }` | Dual-use & SCOMET Appendix 3 cross-check indicator |
| `ImportRulesMatrix.tsx` | `{ rules: DestinationRule[] }` | Categorized checklist of SPS, TBT, and Labeling requirements with compliance state chips |

---

### 2.5 Document Synthesis & Management (`components/documents/`)
| Component | Props Interface | Responsibilities |
| :--- | :--- | :--- |
| `DocChecklistTable.tsx` | `{ documents: TradeDocument[], onPreview: (doc: TradeDocument) => void }` | Table with mandatory/optional tags, filing deadlines, status chips, and generation triggers |
| `DocPreviewModal.tsx` | `{ document: TradeDocument, isOpen: boolean, onClose: () => void }` | Formatted PDF/print preview layout (Commercial Invoice, Packing List, Certificate of Origin) |
| `InvoiceGenerator.tsx` | `{ project: ExportProject, onSave: (data: any) => void }` | Form to customize consignee, items, currency, Incoterms, and bank payment instructions |

---

### 2.6 Certifications & Market Analysis (`components/certifications/` & `components/market/`)
| Component | Props Interface | Responsibilities |
| :--- | :--- | :--- |
| `CertRoadmap.tsx` | `{ certs: CertificationItem[] }` | Step-by-step milestones for EU TRACES, German LUCID, US FDA, ISO standards |
| `LandedCostCalculator.tsx` | `{ fobPrice: number, freight: number, duties: number, vat: number }` | Interactive sliders computing CIF price, landed duty-paid cost, and projected gross margin |
| `DemandTrendChart.tsx` | `{ data: DemandPoint[] }` | Recharts AreaChart visualizing 5-year destination market import trends and CAGR |
| `CompetitorBenchmarking.tsx`| `{ competitors: CompetitorCountry[] }` | Market share comparison table (India vs. Philippines vs. South Africa vs. Vietnam) |

---

### 2.7 Geopolitical Risk & Route Radar (`components/risk/`)
| Component | Props Interface | Responsibilities |
| :--- | :--- | :--- |
| `GeopoliticalRadar.tsx` | `{ factors: RiskFactor[] }` | Multi-axis radar chart showing geopolitical, forex, logistics, regulatory, and credit risks |
| `FXHedgeCalculator.tsx` | `{ pair: string, spotRate: number, hedgeRatio: number }` | Currency volatility estimator and forward contract strike rate recommendations |
| `RouteDisruptionCard.tsx` | `{ alert: RouteAlert }` | Interactive shipping lane map/card highlighting Red Sea/Suez bypass and buffer recommendations |

---

### 2.8 90-Day Export Plan (`components/export-plan/`)
| Component | Props Interface | Responsibilities |
| :--- | :--- | :--- |
| `NinetyDayRoadmap.tsx` | `{ milestones: PlanMilestone[] }` | Visual phased timeline (Phase 1 Compliance -> Phase 2 Quality -> Phase 3 Logistics -> Phase 4 Realization) |
| `MilestoneKanban.tsx` | `{ milestones: PlanMilestone[], onToggleTask: (mId: string, tId: string) => void }` | Interactive task board with checkboxes and progress bar updates |
| `ExportPlanSummary.tsx` | `{ plan: ExportPlan, onDownloadPDF: () => void }` | Printable executive dossier with financial projections, RoDTEP claims, and risk summary |

---

## 3. Atomic UI Primitives (`components/ui/`)

All atomic components are decoupled, accessible, and theme-aware:
- `Button.tsx`: Variants (`primary`, `secondary`, `outline`, `ghost`, `danger`, `agent`), sizes (`sm`, `md`, `lg`), loading spinner slot.
- `Badge.tsx`: Semantic variants (`success`, `warning`, `danger`, `info`, `agent`, `neutral`), optional glowing pulse dot.
- `Card.tsx`: Glassmorphic container with `CardHeader`, `CardTitle`, `CardDescription`, `CardBody`, and `CardFooter`.
- `Input.tsx`: Polished text inputs, search inputs with keyboard shortcut badge, `Textarea`, and custom `Select`.
- `Modal.tsx`: Accessible dialog with focus trap, backdrop blur, ESC key listener, and size variants.
- `Drawer.tsx`: Slide-in drawer for detail inspection, agent traces, and notification center.
- `Tabs.tsx`: Tabbed navigation with active indicator animation.
- `ProgressBar.tsx` & `CircularProgress.tsx`: Linear and radial progress gauges with gradient fills.
- `Tooltip.tsx`: Micro-popover for terminology & legal citations.
- `Toast.tsx`: Non-blocking notification system.
- `DataTable.tsx`: Filterable, searchable, sortable table with pagination and empty state.
- `Skeleton.tsx`: Shimmer loading skeleton for cards, tables, and metrics.
