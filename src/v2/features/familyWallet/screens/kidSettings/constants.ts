// matches src/container/parentKidProfile/mapping.js's textMapping — subText
// is a translation key (old passed it straight to t()), not literal text
export const PERMISSION_TEXT_MAPPING: Record<
  string,
  {label: string; subText: string}
> = {
  ISSUE_CARD: {
    label: 'FWNew.Spending.ToggleTitle2',
    subText: 'FWNew.Spending.Description3',
  },
  CARD_SPENDING: {
    label: 'FWNew.Spending.ToggleTitle4',
    subText: 'FWNew.Spending.Description2',
  },
  SPENDING: {
    label: 'FWNew.Spending.ToggleTitle1',
    subText: 'FWNew.Spending.Description4',
  },
  MARKETPLACE: {
    label: 'FWNew.Spending.ToggleTitle3',
    subText: 'FWNew.Spending.Description1',
  },
};

export const FIELD_NAMES = {
  NOTIFICATIONS: 'notifications',
  FREEZE: 'freeze',
  ISSUE_CARD: 'ISSUE_CARD',
  CARD_SPENDING: 'CARD_SPENDING',
  CARD_SPENDING_MONTHLY: 'CARD_SPENDING_monthly',
  CARD_SPENDING_DAILY: 'CARD_SPENDING_daily',
  SPENDING: 'SPENDING',
  SPENDING_MONTHLY: 'SPENDING_monthly',
  SPENDING_DAILY: 'SPENDING_daily',
  MARKETPLACE: 'MARKETPLACE',
  MARKETPLACE_MONTHLY: 'MARKETPLACE_monthly',
  MARKETPLACE_DAILY: 'MARKETPLACE_daily',
} as const;

export const PERMISSION_GROUPS_WITH_LIMITS = [
  'CARD_SPENDING',
  'SPENDING',
  'MARKETPLACE',
] as const;
