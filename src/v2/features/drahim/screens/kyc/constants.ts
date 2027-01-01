export const TOTAL_STEPS = 5;

export const KYC_STEP = {
  PERSONAL_INFORMATION: 1,
  PERSONAL_INFO_QUESTIONS: 2,
  EMPLOYMENT_INFO: 3,
  INCOME_AND_WEALTH_INFO: 4,
  INVESTMENT_INFO: 5,
} as const;

export { KYC_SECTIONS } from '../../api/constants';
