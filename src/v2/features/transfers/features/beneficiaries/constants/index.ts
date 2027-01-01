export const AddBeneficiaryScreens = {
  ADD_FORM: 'AddBeneficiaryForm',
  CONFIRM: 'ConfirmBeneficiary',
  OTP: 'AddBeneficiaryOTP',
  IVR: 'AddBeneficiaryIVR',
  SUCCESS: 'AddBeneficiarySuccess',
} as const;

export type AddBeneficiaryStep =
  (typeof AddBeneficiaryScreens)[keyof typeof AddBeneficiaryScreens];

