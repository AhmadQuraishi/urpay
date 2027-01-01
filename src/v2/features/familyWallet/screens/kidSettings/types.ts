import {PermissionsMap} from '../../api/types';

export type KidSettingsFormValues = {
  notifications: boolean;
  freeze: boolean;
  ISSUE_CARD: boolean;
  CARD_SPENDING: boolean;
  CARD_SPENDING_monthly: string;
  CARD_SPENDING_daily: string;
  SPENDING: boolean;
  SPENDING_monthly: string;
  SPENDING_daily: string;
  MARKETPLACE: boolean;
  MARKETPLACE_monthly: string;
  MARKETPLACE_daily: string;
};

export type MaxLimits = Record<
  string,
  {
    maxDaily: number;
    maxMonthly: number;
  }
>;
