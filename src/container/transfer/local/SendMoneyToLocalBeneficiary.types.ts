type SendMoneyToLocalBeneficiaryState = {
  activeStep: number;
  editNote?: boolean;
  txnId?: string;
  txnTime?: Date;
  additionalNotes?: string;
  selectedPurpose?: string;
  isQuickTransfer: boolean;
  isNewBeneficiary: boolean;
  includeFees?: boolean;
  defaults: {
    showAvailableLimit: boolean;
    suggestedAmounts: string[];
  };
  amount: number;
  txnAmt?: number;
  txnCurrency?: string;
  vatAmt?: number;
  feeAmt?: number;
  total?: number;
  sourceWalletNumber?: string;
  selectedContact: {
    accountHolderName: string;
    bankName: string;
    bankId: string;
    beneficiaryId: string;
    iban: string;
    nickName?: string;
    relationship?: string;
    otherRelationship?: string;
  };
  ivrRequestId?: string | null;
};

export const LOCAL_TRANSFER_INITIAL_STATE: SendMoneyToLocalBeneficiaryState = {
  activeStep: 0,
  editNote: false,
  txnId: null,
  additionalNotes: undefined,
  isQuickTransfer: false,
  isNewBeneficiary: false,
  selectedPurpose: null,
  includeFees: false,
  defaults: {
    showAvailableLimit: true,
    suggestedAmounts: ['20', '50', '150', '300'],
  },
  amount: 0,
  selectedContact: {
    accountHolderName: null,
    bankName: null,
    bankId: null,
    beneficiaryId: null,
    iban: null,
  },
};

export type SendMoneyToLocalBeneficiary = {
  state: SendMoneyToLocalBeneficiaryState;
  setState: (
    prev: SendMoneyToLocalBeneficiaryState
  ) => SendMoneyToLocalBeneficiaryState;
  mergeState: (obj: Partial<SendMoneyToLocalBeneficiaryState>) => void;
  openShareSlider: () => void;
  LOCAL_TRANSFER_INITIAL_STATE: SendMoneyToLocalBeneficiaryState;
};

export type UserDetailsSelector = {
  allowedTransactionRequestTypes: {
    maxTransactionAmountLimit: number;
    minTransactionAmountLimit: number;
    transactionRequestTypeCode: string;
    transactionRequestTypeId: number;
  }[];
  availableBalance: number;
  sourceWalletNumber: string;
};
