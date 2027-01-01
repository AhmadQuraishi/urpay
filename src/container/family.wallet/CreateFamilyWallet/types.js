// @flow

export type CreateFamilyWalletContext = {
  submitting: boolean,
  setSubmitting: (value: boolean) => void,
  activeStep: number,
  setActiveStep: (value: number) => void,
  childIdNumber: string,
  setChildIdNumber: (value: string) => void,
  childMobile: string,
  setChildMobile: (value: string) => void,
  childDateOfBirth: string | null,
  setChildDateOfBirth: (value: string | null) => void,
};
