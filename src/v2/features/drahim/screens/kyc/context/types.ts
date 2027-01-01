import type { GetDrahimUserStatusResType } from '../../../api/drahim.types';

type KycQuestion = GetDrahimUserStatusResType['kycDetails']['kycQuestions'][number];

// Whatever fields each screen actually collects, keyed by field name —
// carried forward as-is so the confirmation screen can review the real
// submitted values instead of a hand-picked summary.
export type IDrahimPersonalInformation = Record<string, string>;

// Answers for the 4 dynamic KYC-question sections (PERSONAL_INFO,
// EMPLOYMENT_INFO, INCOME_AND_WEALTH_INFO, INVESTMENT_INFO), keyed by
// section id then by question id — replaces the old fixed
// personalDetails/financialAnswers shapes now that fields come from the API.
export type IDrahimKycAnswers = Record<string, Record<string, any>>;

export interface ICreationContextValue {
  personalInformation: IDrahimPersonalInformation;
  setPersonalInformation: (value: IDrahimPersonalInformation) => void;
  kycAnswers: IDrahimKycAnswers;
  setKycSectionAnswers: (sectionId: string, values: Record<string, any>) => void;
  acceptedTermIds: string[];
  setAcceptedTermIds: (value: string[]) => void;
  resetCreationFlow: () => void;
  userStatus: GetDrahimUserStatusResType | null;
  userStatusLoading: boolean;
  setUserStatus: (status: GetDrahimUserStatusResType | null) => void;
  kycQuestionsBySection: Record<string, KycQuestion[]>;
}
