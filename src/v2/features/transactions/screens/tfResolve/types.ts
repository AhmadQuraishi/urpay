export enum TfResolveScreenNames {
  RECEIVER_INFO = 'RECEIVER_INFO',
}

export interface ITfResolveStates {
  transactionDetails: any;
  resolveTransaction: (data: any) => Promise<void>;
  close: () => void;
  // Navigation methods from ScreenWithMultiSteps
  goToNext?: () => void;
  goToPrev?: () => void;
  goToScreen?: (screen: TfResolveScreenNames) => void;
}




