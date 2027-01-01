export enum MgResolveScreenNames {
  SENDER_INFO = 'SENDER_INFO',
  RECEIVER_INFO = 'RECEIVER_INFO',
}

export interface IMgResolveStates {
  transactionDetails: any;
  beneficiaryDetails: any;
  isWU: boolean;
  senderData: {
    senderCitizenship?: string;
    senderCityOfBirth?: string;
    senderCountryOfBirth?: string;
    senderDateOfBirth?: string;
    senderFatherName?: string;
    senderFirstName?: string;
    senderGrandFatherName?: string;
    senderLastName?: string;
    senderMobile?: string;
    senderOccupation?: string;
    senderReceiverRelationship?: string;
  };
  receiverData: {
    receiverCitizenship?: string;
    receiverCityOfBirth?: string;
    receiverCountryOfBirth?: string;
    receiverDateOfBirth?: string;
    receiverFatherName?: string;
    receiverFirstName?: string;
    receiverGrandFatherName?: string;
    receiverLastName?: string;
    receiverMobile?: string;
    receiverOccupation?: string;
    receiverAddress?: string;
    purposeOfTransaction?: string;
    senderReceiverRelationship?: string;
  };
  setSenderData: (data: any) => void;
  setReceiverData: (data: any) => void;
  submitResolve: (
    receiverInfo?: Partial<IMgResolveStates['receiverData']>
  ) => Promise<void>;
  close: () => void;
  activeStep: MgResolveScreenNames;
  setActiveStep: (step: MgResolveScreenNames) => void;
  // Navigation methods from ScreenWithMultiSteps
  goToNext?: () => void;
  goToPrev?: () => void;
  goToScreen?: (screen: MgResolveScreenNames) => void;
}

