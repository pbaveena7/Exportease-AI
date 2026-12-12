import { AgentTraceStep, AgentRole } from '../types';

export interface StreamEvent {
  step: AgentTraceStep;
  progressPct: number;
  activeAgentId: string;
}

export class AgentStreamSimulator {
  private isRunning: boolean = false;
  private timerId: any = null;

  public runPipeline(
    params: { productName: string; country: string; incoterm: string; valueUSD: number },
    onEvent: (event: StreamEvent) => void,
    onComplete: () => void
  ) {
    if (this.isRunning) return;
    this.isRunning = true;

    const traceSteps: {
      agentId: string;
      agentName: string;
      role: AgentRole;
      stepType: 'thought' | 'tool_call' | 'tool_result' | 'delegation' | 'final_output';
      content: string;
      toolName?: string;
      toolInput?: Record<string, any>;
      toolOutput?: Record<string, any>;
      tokensUsed: number;
      latencyMs: number;
    }[] = [
      {
        agentId: 'agent-orchestrator',
        agentName: 'Nexus Orchestrator',
        role: 'Master Orchestrator',
        stepType: 'thought',
        content: `Initiating export trade compliance workflow for "${params.productName}" destined for ${params.country} under ${params.incoterm} terms ($${params.valueUSD.toLocaleString()} value).`,
        tokensUsed: 140,
        latencyMs: 180,
      },
      {
        agentId: 'agent-orchestrator',
        agentName: 'Nexus Orchestrator',
        role: 'Master Orchestrator',
        stepType: 'delegation',
        content: `Delegating product taxonomy & classification to TariffX Classifier subagent.`,
        tokensUsed: 95,
        latencyMs: 120,
      },
      {
        agentId: 'agent-hs',
        agentName: 'TariffX Classifier',
        role: 'HS Tariff Classifier',
        stepType: 'tool_call',
        content: `Querying WCO HS 2022 Nomenclature & Indian ITC(HS) 8-digit Customs Tariff database.`,
        toolName: 'dgft_itc_hs_lookup',
        toolInput: {
          product: params.productName,
          composition: 'Pure dried herbal leaf extract / botanical powder',
          destinationMarket: params.country,
        },
        tokensUsed: 310,
        latencyMs: 420,
      },
      {
        agentId: 'agent-hs',
        agentName: 'TariffX Classifier',
        role: 'HS Tariff Classifier',
        stepType: 'tool_result',
        content: `Match identified: Chapter 09 (Spices & Herbal Preparations) -> Subheading 0910.99 -> National Tariff Line 0910.99.19. Confidence: 98.4%.`,
        toolOutput: {
          hsCode: '0910.99.19',
          description: 'Other Herbal extracts and powders (edible botanicals)',
          basicCustomsDuty: '0%',
          rodtepRate: '2.5%',
        },
        tokensUsed: 260,
        latencyMs: 310,
      },
      {
        agentId: 'agent-orchestrator',
        agentName: 'Nexus Orchestrator',
        role: 'Master Orchestrator',
        stepType: 'delegation',
        content: `HS Code locked at 0910.99.19. Invoking SanctionWatch Sentinel for international compliance screening.`,
        tokensUsed: 80,
        latencyMs: 110,
      },
      {
        agentId: 'agent-compliance',
        agentName: 'SanctionWatch Sentinel',
        role: 'Sanctions & Policy Screener',
        stepType: 'tool_call',
        content: `Executing global sanctions, denied entities, and SCOMET dual-use cross-reference search.`,
        toolName: 'screen_sanctions_and_dual_use',
        toolInput: {
          hsCode: '0910.99.19',
          destinationCountry: params.country,
          watchlists: ['OFAC SDN', 'UN Sanctions', 'EU Sanctions Map', 'DGFT DEL'],
        },
        tokensUsed: 420,
        latencyMs: 530,
      },
      {
        agentId: 'agent-compliance',
        agentName: 'SanctionWatch Sentinel',
        role: 'Sanctions & Policy Screener',
        stepType: 'tool_result',
        content: `Screening passed cleanly: 0 matches found across 5 watchlists. Export policy: FREE. Non-SCOMET.`,
        toolOutput: {
          policyStatus: 'Free',
          isDualUse: false,
          sanctionsMatches: 0,
          euTracesRequirement: 'Mandatory TRACES-NT COI for organic bio-labeling',
        },
        tokensUsed: 380,
        latencyMs: 340,
      },
      {
        agentId: 'agent-trade-agreement',
        agentName: 'FTA Optimizer',
        role: 'Trade Agreement Optimizer',
        stepType: 'tool_call',
        content: `Evaluating preferential tariffs, GSP status, and RoDTEP export remission benefits.`,
        toolName: 'optimize_tariffs_and_incentives',
        toolInput: {
          hsCode: '0910.99.19',
          fobValueUSD: params.valueUSD,
          destinationCountry: params.country,
        },
        tokensUsed: 290,
        latencyMs: 380,
      },
      {
        agentId: 'agent-trade-agreement',
        agentName: 'FTA Optimizer',
        role: 'Trade Agreement Optimizer',
        stepType: 'tool_result',
        content: `Trade benefits calculated: Destination basic tariff 0% under EU GSP. Indian RoDTEP incentive: 2.5% ($${((params.valueUSD * 2.5) / 100).toLocaleString()}).`,
        toolOutput: {
          destinationTariffPct: 0.0,
          rodtepIncentiveUSD: (params.valueUSD * 2.5) / 100,
          netIncentivePct: 2.5,
        },
        tokensUsed: 220,
        latencyMs: 250,
      },
      {
        agentId: 'agent-risk',
        agentName: 'Landed Cost & Risk Radar',
        role: 'Risk & Landed Cost Agent',
        stepType: 'tool_call',
        content: `Simulating ocean freight routes, transit delays via Cape of Good Hope, and FX volatility hedge ratio.`,
        toolName: 'simulate_landed_cost_and_fx',
        toolInput: {
          destination: params.country,
          incoterm: params.incoterm,
          valueUSD: params.valueUSD,
        },
        tokensUsed: 380,
        latencyMs: 440,
      },
      {
        agentId: 'agent-docs',
        agentName: 'Customs DocuSynth',
        role: 'Customs Document Synthesizer',
        stepType: 'tool_call',
        content: `Synthesizing export documentation bundle: Commercial Invoice, Packing List, and Phytosanitary Certificate.`,
        toolName: 'synthesize_trade_documents',
        toolInput: {
          hsCode: '0910.99.19',
          incoterm: params.incoterm,
          itemsCount: 1,
        },
        tokensUsed: 460,
        latencyMs: 580,
      },
      {
        agentId: 'agent-orchestrator',
        agentName: 'Nexus Orchestrator',
        role: 'Master Orchestrator',
        stepType: 'final_output',
        content: `Export analysis synthesis complete! Overall Readiness Score: 94/100. Trade route verified, documents generated, and 90-day action plan established.`,
        tokensUsed: 190,
        latencyMs: 210,
      },
    ];

    let currentStepIndex = 0;

    const executeNext = () => {
      if (currentStepIndex >= traceSteps.length) {
        this.isRunning = false;
        onComplete();
        return;
      }

      const stepData = traceSteps[currentStepIndex];
      const step: AgentTraceStep = {
        id: `step-${Date.now()}-${currentStepIndex}`,
        timestamp: new Date().toLocaleTimeString(),
        ...stepData,
      };

      const progressPct = Math.round(((currentStepIndex + 1) / traceSteps.length) * 100);

      onEvent({
        step,
        progressPct,
        activeAgentId: stepData.agentId,
      });

      currentStepIndex++;
      const nextDelay = Math.max(350, stepData.latencyMs);
      this.timerId = setTimeout(executeNext, nextDelay);
    };

    executeNext();
  }

  public stop() {
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.isRunning = false;
  }
}

export const agentStreamSimulator = new AgentStreamSimulator();
