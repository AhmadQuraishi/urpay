export type TransactionAmountType = {
  value: number;
  currency: string;
  valueWithVatAndFee?: number;
  valueWithVatAndFeeCurrency?: string;
  originalLocalValue?: number;
  originalLocalCurrency?: string;
};

export type FeeType = {
  value: number;
  currency: string;
};

export type ConsumerTransactionInfoType = {
  transactionReferenceId: string;
  transactionRequestType: string;
  amount: {value: number; currency: string};
  originalAmount: {value: number; currency: string};
  transactionType: 'DEBIT' | 'CREDIT';
  transactionDateAndTime: string;
  counterpartPartyNameAr?: string;
  counterpartPartyNameEn?: string;
  feeAmount?: FeeType;
  vatAmount?: FeeType;
  externalTransactionId?: string;
  counterpartBeneficiaryId?: string;
  status?: string;
  cashbackDetails?: {
    cashbackAmount: {value: number; currency: string};
    cashbackPercentage: number;
  };
  originalLocalAmount?: {value: number; currency: string};
  counterpartBeneficiaryName?: string;
  transactionCategory?: string;
  externalTransactionStatus?: string;
  isValidForDispute?: boolean;
  initialExternalTransactionId?: string;
  mtoFeesAmount?: FeeType;
  mgExternalTransactionStatusDate?: string;
  exchangeRateApplied?: number;
  rate?: number;
};

export type MoneyTransferOperatorType = {
  lastName: string;
  firstName: string;
  updateDate: string;
  mobileCountryCode: string;
  walletName: string;
  walletFullName: string;
  updateUser: string;
  createUser: string;
  walletAccountNumber: string;
  createDate: string;
};

export type BeneficiaryDetailsType = {
  beneficiary: {
    beneficiaryId: string;
    partyId: string;
    userId: string;
    isLocal: boolean;
    status: string;
    accountHolderName: string;
    nickName: string;
    countryCode: string;
    firstName: string;
    lastName: string;
    identity?: object;
    receiverCurrency: string;
    relationship: string;
    receiverPhoneCountryCode: string;
    moneyTransferOperators: string | Record<string, MoneyTransferOperatorType>;
    deliveryOption: string;
    createAndUpdateDetails?: {
      createUser: string;
      createDate: string;
      updateDate?: string;
    };
  };
  moneyTransferOperators?: Record<string, MoneyTransferOperatorType>;
};

export type EnabledActionsType = {
  isEditEnabled: boolean;
  isCancelEnabled: boolean;
  isInquiryEnabled: boolean;
  isSenderResolveNeeded: boolean;
  isReceiverResolveNeeded: boolean;
};

export type InternationalTransResponseType = {
  consumerTransactionInfo: ConsumerTransactionInfoType;
  beneficiaryDetails: BeneficiaryDetailsType;
  enabledActions: EnabledActionsType;
  moreInfoNeededFlag: string;
};

export type WUAdditionalInfoType = {
  isFormSubmitted: boolean;
  transactionAdditionalInfo: Record<string, any>;
};

export type MoneyGramAdditionalInfoType = {
  isFormSubmitted: boolean;
  isSenderResolved: boolean;
  isReceiverResolved: boolean;
  transactionAdditionalInfo: Record<string, any>;
};

export type RiaAdditionalInfoType = {
  isFormSubmitted: boolean;
  transactionAdditionalInfo?: Record<string, any>;
};

export type TransactionItemType = {
  amount: TransactionAmountType;
  beneficiaryId: string;
  maskedPAN?: string | null;
  counterpartPartyNameAr?: string;
  counterpartPartyNameEn?: string;
  feeAmount?: FeeType;
  originalAmount: {currency: string; value: number};
  transactionDateAndTime: string;
  transactionReferenceId: string;
  externalTransactionId?: string;
  originalTransactionRequestType: string;
  transactionRequestType: string;
  transactionType: 'DEBIT' | 'CREDIT';
  vatAmount?: FeeType;
  transactionDescription?: string;
  status?: string;
  counterpartBeneficiaryName?: string;
  isValidForDispute?: boolean;
  isSplittable?: boolean;
  externalTransactionStatus?: string;
  showSurvey?: boolean;
  checkSplit?: {
    showSplit: boolean;
    alreadySplitted: boolean;
  };
  moneyGramInfo?: MoneyGramAdditionalInfoType;
  riaInfo?: RiaAdditionalInfoType;
  internationalTransResponse?: InternationalTransResponseType;
  beneficiaryDetails?: BeneficiaryDetailsType;
  wuAdditionalInfo?: WUAdditionalInfoType;
};

export type TransactionListResponseType = TransactionItemType[];
