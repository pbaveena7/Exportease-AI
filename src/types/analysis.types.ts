export interface AnalysisResultDTO {
  id: string;
  project_id: string;
  steps_completed: string[];
  current_step: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  data: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface AnalysisWizardPayload {
  project_id: string;
  mode: 'quick' | 'comprehensive';
}
