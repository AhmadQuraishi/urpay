export const BENEFICIARIES_TYPE = {
  CONTACT: 'CONTACT',
  LOCAL_BANK: 'LOCAL',
  INTERNATIONAL: 'INTERNATIONAL',
  GLOBAL_WALLET: 'GLOBAL_WALLET',
  MUSAND: 'MUSAND',
} as const;

export type TBeneficiary =
  (typeof BENEFICIARIES_TYPE)[keyof typeof BENEFICIARIES_TYPE];

export type AddBeneficiaryForm = {
  fullName: string;
  iban: string;
  nickname: string;
  bankName?: string;
};
export type CreateLocalBeneficiaryParams = {
  fullName: string;
  nickname: string;
  iban: string;
};

export type CreateLocalBeneficiaryResult = {
  ok: boolean;
  body?: any;
  errorCode?: string;
  header?: any;
};
