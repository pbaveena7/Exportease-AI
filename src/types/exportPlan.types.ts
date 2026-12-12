import { Citation } from './chat.types';

export type PlanPhaseId = 'PHASE_A' | 'PHASE_B' | 'PHASE_C' | 'PHASE_D' | 'PHASE_E' | 'PHASE_F' | 'PHASE_G' | 'PHASE_H';
export type PlanStatus = 'COMPLETED' | 'IN_PROGRESS' | 'PENDING' | 'BLOCKED';

export interface ExportPlanPhase {
  id: PlanPhaseId;
  title: string;
  status: PlanStatus;
  summary: string;
  requirements: string[];
  prerequisites: string[];
  next_action: string;
  confidence: number;
  citations: Citation[];
}

export interface ExportPlan {
  project_id: string;
  overall_status: PlanStatus;
  completion_percentage: number;
  phases: ExportPlanPhase[];
}
