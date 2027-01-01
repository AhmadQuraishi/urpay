export interface VCashTransactionType {
  id?: string;
  journeyConfigurationId?: string;
  transactionType?: string;
}

export interface VCashMilestone {
  amount: number;
  id: string;
  journeyConfigurationId: string;
  order: number;
}

export interface VCashJourneyConfiguration {
  eligibleTransactionTypes?: VCashTransactionType[];
  id?: string;
  milestones?: VCashMilestone[];
  name?: string;
}

export interface VCashTimestamp {
  date?: number;
  day?: number;
  hours?: number;
  minutes?: number;
  month?: number;
  nanos?: number;
  seconds?: number;
  time?: number;
  timezoneOffset?: number;
  year?: number;
}

export type VCashJourneyStatus = 'ACTIVE' | 'COMPLETED' | 'EXPIRED';

export interface VCashJourney {
  accumulatedBalance?: number;
  currentMilestoneOrder?: number;
  expireAfter?: VCashTimestamp;
  id?: string;
  journeyConfigurationId?: string;
  partyId?: string;
  status?: VCashJourneyStatus;
}

export interface VCashJourneyOverview {
  journeyConfigs?: VCashJourneyConfiguration[];
  journeys?: VCashJourney[];
  totalBalance?: number;
}
