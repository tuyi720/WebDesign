export type CheckStatus = 'pending' | 'running' | 'success' | 'failed' | 'expired';
export type RiskLevel = 'none' | 'low' | 'medium' | 'high' | 'critical';

export interface CheckItem {
  id: string;
  name: string;
  firstLevelKey: string;
  secondLevelKey: string;
  status: CheckStatus;
  riskLevel: RiskLevel;
  anomalyCount: number;
  score?: number;
  lastRunAt?: string;
  description: string;
}

export interface SecondLevelMenu {
  key: string;
  label: string;
  firstLevelKey: string;
}

export interface FirstLevelMenu {
  key: string;
  label: string;
}
