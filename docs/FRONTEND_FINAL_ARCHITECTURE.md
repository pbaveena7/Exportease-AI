# ExportEase AI Frontend Architecture

## Overview
ExportEase AI is an enterprise-grade trade intelligence dashboard that integrates a Multi-Agent System (LLM + Verification) with a robust React frontend. The application enables users to generate comprehensive export roadmaps, risk assessments, and compliance documentation.

## Core Technologies
- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **Styling**: Vanilla CSS (CSS Modules & Utility classes defined in `tokens.css` and `index.css`)
- **State Management**: Zustand (Multi-store architecture for different domains)
- **Routing**: React Router DOM (v6) with `React.lazy` and `Suspense` for code splitting
- **Data Fetching**: Axios with AbortController for request cancellation
- **Icons**: Lucide React

## Application Modules
The application is structured into the following key modules within the `/projects/:projectId` route:

1. **Dashboard & Summary (`/`)**: High-level overview of project status.
2. **Analysis Wizard (`/analysis`)**: Multi-step form to initiate export analysis.
3. **Agent Trace (`/agents`)**: Real-time WebSocket visualization of the LLM multi-agent orchestrator.
4. **HS Classification (`/hs`)**: Product classification data and customs tariffs.
5. **Compliance (`/compliance`)**: Regulatory compliance constraints for the product-market pair.
6. **Documents (`/documents`)**: Commercial and customs documentation requirements.
7. **Certifications (`/certifications`)**: Mandatory and conditional product certifications.
8. **Market Intelligence (`/market`)**: Market summary, risks, and opportunities.
9. **Risk Dashboard (`/risk`)**: Aggregated multi-vector risk scores and mitigation plans.
10. **Export Plan (`/export-plan`)**: The final generated roadmap with step-by-step phased execution.

## Routing and Hardening Strategy
- **Code Splitting**: All major pages are lazy-loaded using `React.lazy` to ensure a minimal initial bundle size.
- **Error Boundaries**: A global `ErrorBoundary` wraps the application to gracefully catch React rendering errors and present a fallback UI (`ErrorState`) instead of crashing.
- **State Fallbacks**: Reusable UI components for `OfflineState`, `EmptyState`, and `InsufficientEvidence` handle scenarios where backend data is unavailable or the connection is lost.

## State Management Architecture
Zustand is utilized across multiple modular stores:
- `useProjectStore`: Manages global project contexts.
- `useAgentSocket`: Handles WebSocket connections for real-time agent events with deduplication.
- `useExportStore`, `useRiskStore`, `useExportPlanStore`, etc.: Manage domain-specific server state.

## UI/UX Principles
- **Aesthetics**: Premium dark mode design leveraging deep slates, vibrant brand accents (blues/purples), and smooth gradients.
- **Micro-interactions**: Hover states, smooth transitions, and loading skeletons ensure a dynamic feel.
- **Accessibility**: Status indicators never rely on color alone (incorporating icons and text labels). Semantic HTML and keyboard navigation are prioritized.
- **No Fabricated Data**: If data is missing or confidence is low, the UI explicitly displays "Data Not Available" or "Review Required" instead of hallucinating statistics.
