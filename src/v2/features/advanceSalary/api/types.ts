export type Status =
  | 'ACCEPTED_OFFER'
  | 'CLAIMED'
  | 'COLLECTED'
  | 'DOCUMENT_SIGNING'
  | 'ERROR'
  | 'EXPIRED'
  | 'INITIATED'
  | 'IVR_WAITING'
  | 'OFFER_SENT'
  | 'REJECTED';

export type AdvanceSalaryEligibilityCheckResType = {
  internalIneligibilityReason?: string;
  isEligible: boolean;
};

export type AdvanceSalaryStartProcessReqType = {
  action: 'START';
};

export type AdvanceSalaryStartProcessApplicationStatus =
  | 'IVR_WAITING'
  | 'DOCUMENT_SIGNING'
  | 'OFFSER_SENT'
  | 'INITIATED'
  | 'AWAITING_DISBURSEMENT'
  | 'PENDING_DECISION'
  | 'CLAIMED'
  | 'COLLECTED'
  | 'CANCELLED'
  | 'ERROR'
  | 'EXPIRED'
  | 'REJECTED';

export type AdvanceSalaryStartProcessResType = {
  applicationId?: string;
  applicationStatus?: AdvanceSalaryStartProcessApplicationStatus;
};

export type AdvanceSalaryGetApplicationReqType = {
  limit?: number;
  offset?: number;
  statuses?: Array<Status>;
};

export type ApplicationItem = {
  applicationId?: string;
  applicationStatus?: string;
  collectionTransactionId?: string;
  externalApplicationId?: string;
  partyId?: string;
  poiId?: string;
  poiType?: string;
  reason?: string;
  stageStatus?: string;
  walletNumber?: string;
  createAndUpdateDetails?: {
    createUser?: string;
    updateUser?: string;
    createDate?: string;
    updateDate?: string;
  };
  offer?: {
    apr?: number;
    commodityFeesAmount?: number;
    currency?: string;
    financeAmount?: number;
    id?: string;
    managementFeesAmount?: number;
    maximumFinanceAmount?: number;
    offerFinanceAmount?: number;
    requestedFinanceAmount?: number;
    totalFinanceAmount?: number;
    vatAmount?: number;
  };
};

export type AdvanceSalaryGetApplicationResType = {
  count?: number;
  applications?: Array<ApplicationItem>;
};

export type ActionInput = {
  action: 'CANCEL' | 'SIGN_CONTRACTS' | 'REJECT';
};

export type AdvanceSalaryCancelApplicationReqType = {
  applicationId: string;
  input: ActionInput;
};

export type AdvanceSalaryOfferDetailsReqType = {
  applicationId: string;
};

export type AdvanceSalaryOfferDetailsResType = {
  application?: Array<ApplicationItem>;
};

export type AdvanceSalaryIVRStatusReqType = {
  applicationId: string;
};

export type AdvanceSalaryIVRStatusResType = {
  stageStatus: 'PENDING_CONFIRMATION_STAGE' | 'PENDING_CONTRACT_SIGN';
};

export type AdvanceSalaryContractsInquiryReqType = {
  applicationId: string;
};

export type DocumentItem = {
  documentId?: string;
  documentName?: string;
  documentNameArabic?: string;
  documentNameEnglish?: string;
  isMandatory?: string;
  isValid?: number;
  baseData?: string; // base64
};

export type AdvanceSalaryContractsInquiryResType = {
  uploadDocumentsList?: Array<DocumentItem>;
};

export type AdvanceSalarySignContractsReqType = {
  applicationId: string;
  input: ActionInput;
};

export type AdvanceSalaryRejectIVRReqType = {
  applicationId: string;
  input: ActionInput;
};

export type AcceptRejectContractReqType = {
  applicationId: string;
  consent: 'ACCEPT' | 'DECLINE';
};
