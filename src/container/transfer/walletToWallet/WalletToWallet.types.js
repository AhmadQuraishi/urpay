export type WalletToWalletMultiStepType = {
  state: WalletToWalletState,
  setState: (prev: WalletToWalletState) => void,
  selectedContact: any,
  setSelectedContact: (contact: any, success: any) => Promise<any>,
  mergeState: (obj: WalletToWalletState) => void,
  back: () => void,
  cross: () => void,
  openModal: () => void,
  openRemainingBalanceModal: (amount: number) => void,
  openTopUpSlider: (member: any) => void,
  openShareSlider: () => void,
};

export type WalletToWalletState = {
  activeStep?: number,
  additionalNotes?: string,
  purpose?: string,
  amount?: number,
  editTransfer?: boolean,

  otpRef?: any,
  txnId?: any,
  txnTime?: any,
};

export const WALLET_TO_WALLET_INITIAL_STATE: WalletToWalletState = {
  activeStep: 0,
  requestId: null,
};
