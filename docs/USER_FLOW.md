# EXPORTease AI — User Experience & Workflow Specification

> **User Persona**: Indian MSME Exporter / Export Manager / Trade Compliance Officer seeking to expand into international markets (USA, EU, GCC, UK, East Asia) while ensuring zero customs delays, 100% regulatory compliance, maximum export incentive realization, and transparent landed cost estimation.

---

## 1. Global User Journey Map

```mermaid
journey
    title Indian MSME Export Intelligence Journey
    section 1. Onboarding & Profile
      Register / Login: 5: Exporter
      Enter IEC & GSTIN: 4: Exporter
      Auto-fetch DGFT & RCMC details: 5: EXPORTease AI
      Add product catalog: 4: Exporter
    section 2. Export Project Creation
      Launch New Analysis Wizard: 5: Exporter
      Select target country & Incoterm: 5: Exporter
      Submit for AI Multi-Agent execution: 5: Exporter
    section 3. Real-Time Agent Synthesis
      Stream Live Multi-Agent Trace: 5: EXPORTease AI
      Inspect Agent Reasoning & Tools: 5: Exporter
      Review 8-digit HS Code & Tariff: 5: Exporter
    section 4. Regulatory & Compliance
      Review Sanctions & SCOMET check: 5: Exporter
      Inspect Destination Import Rules: 4: Exporter
      Review TRACES & LUCID requirements: 4: Exporter
    section 5. Documents & Execution
      Review Automated Document Checklist: 5: Exporter
      Preview & Validate Commercial Invoice: 5: Exporter
      Inspect Landed Cost & Risk Radar: 5: Exporter
      Track 90-Day Actionable Export Plan: 5: Exporter
```

---

## 2. Detailed Step-by-Step User Flows

### Flow 1: Authentication & MSME Onboarding
1. **Entry**: User lands on `/auth/login` or `/auth/register`.
2. **Registration**: User enters Work Email, Password, Legal Company Name, and Phone Number.
3. **MSME Verification Flow (`/auth/onboarding`)**:
   - Step 1: Input 10-digit **IEC (Importer-Exporter Code)** and **GSTIN**.
   - Step 2: Backend (SET 3) validates against DGFT records and populates Registered Address, PAN, and Udyam Registration.
   - Step 3: Select Export Promotion Council (**RCMC**): FIEO, APEDA, EEPC, TEXPROCIL, CHEMEXCIL, or SPICES BOARD.
   - Step 4: Add initial export product items (Title, Composition, Unit Price, Weight).
4. **Transition**: Redirects to `/` (Executive Dashboard) with initialized MSME profile state.

---

### Flow 2: Executive Dashboard & Navigation
1. **Header & Context Bar**:
   - Active Project Switcher (e.g. *Organic Moringa to Germany*, *Turmeric to Dubai*).
   - Global Search (`Ctrl+K` Command Palette): Direct jump to HS codes, compliance rules, documents, or settings.
   - Live Multi-Agent status indicator (Idle / Running pipeline / Finished).
   - Dark/Light Theme toggle.
2. **Dashboard Cards**:
   - **Export Readiness Score Dial (0–100%)**: Visual gauge combining HS accuracy, compliance screening, document completeness, and risk clearance.
   - **Active Projects Portfolio**: Cards showing destination flags, transport mode, shipment values, and pipeline statuses.
   - **Live Regulatory Alerts**: High-priority notices (e.g. EU Deforestation Regulation enforcement, Red Sea shipping delay alerts).
   - **Quick Action Bar**: "Start New Export Analysis", "AI HS Code Finder", "Generate Shipping Documents", "Ask AI Export Advisor".

---

### Flow 3: New Export Analysis Wizard (`/wizard` or `/projects/new`)
A 5-step guided wizard designed to capture all trade parameters for the AI Multi-Agent System:

```
[Step 1: Product Definition] ──> [Step 2: Destination & Route] ──> [Step 3: Quality & Certs] ──> [Step 4: Commercial & Incoterms] ──> [Step 5: Agent Pipeline Trigger]
```

- **Step 1: Product Definition**:
  - Select from catalogue or type new product name.
  - Specify raw materials / composition (e.g. *100% Organic Moringa Leaf Powder, freeze-dried*).
  - Intended usage (Food Grade / Cosmetic / Industrial / Pharmaceutical).
- **Step 2: Destination & Route**:
  - Destination Country (e.g. *Germany*) & Port of Entry (e.g. *Port of Hamburg*).
  - Origin Port in India (e.g. *Nhava Sheva INNSA* or *Mundra INMUN*).
  - Mode of Transport (*Ocean FCL, Ocean LCL, Air Cargo, Courier*).
- **Step 3: Quality & Certifications**:
  - Select existing certifications (ISO 22000, Organic NPOP, USDA, GMP, Halal, Kosher).
- **Step 4: Commercial Terms & Shipment Value**:
  - Incoterms 2020 (*FOB, CIF, CFR, DDP, CIP, EXW*).
  - Total Quantity & Estimated Shipment Value in USD / INR.
  - Target Dispatch Date.
- **Step 5: AI Pipeline Initiation**:
  - System displays summary review card.
  - Exporter clicks **"Initiate AI Trade Orchestrator"**.
  - Immediate transition to `/agent-trace` with live WebSocket streaming.

---

### Flow 4: Live Multi-Agent Trace (`/agent-trace`)
1. **Interactive Agent DAG Visualizer**:
   - Dynamic node graph showing real-time states:
     - `Nexus Orchestrator` (Root)
     - `TariffX Classifier` (HS Code Subagent)
     - `SanctionWatch Sentinel` (Policy & Screening Subagent)
     - `FTA Optimizer` (Tariff & Incentive Subagent)
     - `Customs DocuSynth` (Document Generation Subagent)
     - `Landed Cost & Risk Radar` (Financial & Logistics Subagent)
2. **Thought Timeline & Event Stream**:
   - Real-time token stream of the agent's chain-of-thought.
   - Expandable **Tool Call Badges** displaying inputs, executed parameters, and returned payloads (e.g. `dgft_itc_hs_lookup`, `screen_sanctions`).
3. **Telemetry & Execution Metrics**:
   - Total latency (ms), token consumption counter, and active model identifier.
4. **Completion Action**:
   - Banner notification with direct links to generated reports: HS Classification, Compliance Report, Document Checklist, Market Analysis.

---

### Flow 5: HS Classification & Tariff Explorer (`/hs-code`)
1. **AI Predicted HS Code Header**:
   - 8-digit code (e.g. `0910.99.19`) with confidence pill (e.g. `98.4% Match`).
   - GRI (General Rules of Interpretation) legal rationale and verified RAG citations from Indian Customs ITC(HS).
2. **Interactive 8-Digit Taxonomy Tree**:
   - Hierarchical breakdown: Chapter 09 -> Heading 0910 -> Subheading 0910.99 -> National Tariff Line 0910.99.19.
3. **Duty & Export Incentive Breakdown**:
   - Basic Customs Duty (BCD) & Export Cess in India (0%).
   - Destination Import Tariff (0% under EU GSP / MFN).
   - **RoDTEP / RoSCTL Incentive**: Visual claim calculator showing 2.5% rebate value.
4. **Alternative Code Candidates**:
   - Comparison table of secondary HS options with confidence ratings and re-classification triggers.

---

### Flow 6: Compliance & Sanctions Report (`/compliance`)
1. **Export Policy Verdict**:
   - Large status banner: **FREE** (Green) / **RESTRICTED** (Amber) / **PROHIBITED** (Red) / **SCOMET** (Purple).
   - Reference to DGFT Foreign Trade Policy (FTP 2023-2028) notification.
2. **Sanctions & Denied Party Radar**:
   - Results from OFAC SDN, UN Consolidated, EU Sanctions, and DGFT Denied Entity List (0 matches).
3. **Destination Country Import Requirements Matrix**:
   - Categorized rules: Sanitary/Phytosanitary (SPS), Technical Barriers (TBT), Labeling & Packaging.
   - Status indicators (`Compliant`, `Action Required`, `Warning`).
4. **Mandatory Packaging & Labeling Guidelines**:
   - Required languages, batch coding, country of origin marks, and EU Green Dot / German LUCID recycling symbols.

---

### Flow 7: Export Document Checklist & Generator (`/documents`)
1. **Comprehensive Document Table**:
   - List of mandatory vs optional documents:
     - Commercial Invoice
     - Packing List
     - Certificate of Origin (CoO)
     - Phytosanitary / Fumigation Certificate
     - Shipping Bill (ICEGATE)
     - Bill of Lading (BL) / Air Waybill (AWB)
2. **Status & Action Controls**:
   - Status chips: `Generated`, `Verified`, `Requires Signature`, `Pending Filing`.
   - Actions: **Preview**, **Regenerate with AI**, **Download PDF**, **Print**.
3. **Interactive Document Preview Modal**:
   - Formatted trade document layout with exporter/importer details, itemized goods table, Incoterms, and authorized signatory placeholders.

---

### Flow 8: Certifications & Market Analysis (`/certifications` & `/market-analysis`)
1. **Certification Roadmap**:
   - Step-by-step progress for mandatory regional certifications (e.g. EU Organic via TRACES-NT, German LUCID register, US FDA 510(k), EU REACH).
   - Estimated cost in USD, lead times in days, and audit requirements.
2. **Market Demand & Price Benchmarking**:
   - Market size, CAGR growth rate, top competing supplying countries.
   - **Landed Cost Calculator**:
     - Sliders for FOB Price, Freight, Marine Insurance, Import Tariff, and VAT.
     - Dynamic gross margin percentage and retail price parity.

---

### Flow 9: Geopolitical Risk & Route Radar (`/risk`)
1. **Composite Risk Score Dial**:
   - Overall Risk rating (Low / Moderate / High).
2. **Active Disruption Alerts**:
   - Interactive shipping lane notifications (e.g. Red Sea diversion adding 10–12 transit days).
3. **Forex Volatility & Hedging**:
   - USD/INR 7-day trend, forward contract recommendations, and currency risk mitigation actions.
4. **Risk Factor Heatmap**:
   - Categorized breakdowns: Geopolitical, Forex, Logistics, Regulatory, Buyer Credit Default.

---

### Flow 10: 90-Day Actionable Export Plan (`/export-plan`)
1. **4-Phase Milestone Timeline**:
   - Phase 1: Compliance & HS Codes (Days 1–10)
   - Phase 2: Certifications & Sampling (Days 11–25)
   - Phase 3: Logistics & Customs Clearance (Days 26–38)
   - Phase 4: Bank Realization & RoDTEP Claim (Days 39–45)
2. **Interactive Kanban & Task Checklists**:
   - Exporter can toggle completion checkboxes to track progress.
   - Dynamic recalculation of milestone completion percentages.
3. **Export & Print**:
   - "Export Executive Summary" button to print a PDF export readiness dossier.

---

### Flow 11: Multi-Agent AI Export Chat Advisor (`/chat`)
1. **Context-Aware Chat Workspace**:
   - Pre-loaded with current project context.
2. **Quick Prompt Shortcuts**:
   - "Calculate Landed Cost in Hamburg", "Check EU Deforestation Regulation", "Explain RoDTEP Benefits".
3. **Rich Streaming Output**:
   - Markdown formatted responses, legal citations with source tooltips, and interactive embedded action cards.
