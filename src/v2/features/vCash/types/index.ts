export type VCashServiceIDType = string;

export interface VCashServiceProgress {
  id: VCashServiceIDType;
  labelKey: string;
  iconName: string;
  amount: number;
  progressSegments?: number;
  progressPercentage?: number;
  currentMilestoneOrder?: number;
  daysLeft?: number;
}

export interface VCashJourneyProgress extends VCashServiceProgress {
  currentMilestoneOrder: number;
  progressSegments: number;
  progressPercentage: number;
  milestones: MilestonePreview[];
}

export type MilestoneState = 'completed' | 'current' | 'upcoming';

export interface MilestonePreview {
  id?: string;
  amount: number;
  state: MilestoneState;
}
