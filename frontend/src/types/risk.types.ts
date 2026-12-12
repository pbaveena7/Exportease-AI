// ============================================================================
// RISK & EXPORT PLAN TYPES
// ============================================================================

export interface RiskFactorDTO {
  category: 'Geopolitical' | 'Forex Volatility' | 'Logistics' | 'Regulatory' | 'Buyer Credit';
  risk_level: 'Low' | 'Medium' | 'High' | 'Critical';
  score: number;
  title: string;
  impact: string;
  mitigation: string;
}

export interface RiskRadarDTO {
  composite_score: number;
  risk_level: 'Low' | 'Moderate' | 'High' | 'Severe';
  disruption_bulletins: string[];
  factors: RiskFactorDTO[];
  fx_hedge_guidance: {
    currency_pair: string;
    spot_rate: number;
    trend_7d_pct: number;
    forward_strike_recommendation: number;
    strategy: string;
  };
}

export interface PlanTaskDTO {
  id: string;
  title: string;
  is_completed: boolean;
  due_date?: string;
}

export interface ExportPlanMilestoneDTO {
  id: string;
  phase_title: string;
  day_range: string;
  description: string;
  status: 'completed' | 'in_progress' | 'pending';
  progress_pct: number;
  tasks: PlanTaskDTO[];
}

export interface ActionableExportPlanDTO {
  project_id: string;
  total_duration_days: number;
  estimated_cost_usd: number;
  rodtep_net_incentive_usd: number;
  milestones: ExportPlanMilestoneDTO[];
}
