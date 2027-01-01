import {
  DRAHIM_USER_STATUS,
  DRAHIM_GENDER,
  DRAHIM_GOV_GENDER,
  DRAHIM_VALIDITY_STATUS,
  DRAHIM_IDENTIFIER_TYPE,
  KYC_SECTIONS,
  KYC_ANSWER_TYPES,
  DRAHIM_KYC_VALIDATION_TYPE,
  DRAHIM_REGISTRATION_STATUS,
  DRAHIM_NL_USER_STATUS,
  DRAHIM_RISK_LEVEL,
  DRAHIM_FEE_CATEGORY,
  DRAHIM_FEE_MODE,
  DRAHIM_FEE_TYPE,
  DRAHIM_TRANSACTION_TYPE,
  DRAHIM_TRANSACTION_STATUS,
  DRAHIM_ORDER_DIRECTION,
  DRAHIM_WITHDRAWAL_TYPE,
  DRAHIM_EXTENDED_FLOW_ENTRY_TYPE,
} from './constants';

export type DrahimUserStatus = (typeof DRAHIM_USER_STATUS)[keyof typeof DRAHIM_USER_STATUS];
export type DrahimGender = (typeof DRAHIM_GENDER)[keyof typeof DRAHIM_GENDER];
export type DrahimGovGender = (typeof DRAHIM_GOV_GENDER)[keyof typeof DRAHIM_GOV_GENDER];
export type DrahimValidityStatus = (typeof DRAHIM_VALIDITY_STATUS)[keyof typeof DRAHIM_VALIDITY_STATUS];
export type DrahimIdentifierType = (typeof DRAHIM_IDENTIFIER_TYPE)[keyof typeof DRAHIM_IDENTIFIER_TYPE];
export type DrahimKycSection = (typeof KYC_SECTIONS)[keyof typeof KYC_SECTIONS];
export type DrahimKycAnswerType = (typeof KYC_ANSWER_TYPES)[keyof typeof KYC_ANSWER_TYPES];
export type DrahimKycValidationType = (typeof DRAHIM_KYC_VALIDATION_TYPE)[keyof typeof DRAHIM_KYC_VALIDATION_TYPE];
export type DrahimRegistrationStatus = (typeof DRAHIM_REGISTRATION_STATUS)[keyof typeof DRAHIM_REGISTRATION_STATUS];
export type DrahimNLUserStatus = (typeof DRAHIM_NL_USER_STATUS)[keyof typeof DRAHIM_NL_USER_STATUS];
export type DrahimRiskLevel = (typeof DRAHIM_RISK_LEVEL)[keyof typeof DRAHIM_RISK_LEVEL];
export type DrahimFeeCategory = (typeof DRAHIM_FEE_CATEGORY)[keyof typeof DRAHIM_FEE_CATEGORY];
export type DrahimFeeMode = (typeof DRAHIM_FEE_MODE)[keyof typeof DRAHIM_FEE_MODE];
export type DrahimFeeType = (typeof DRAHIM_FEE_TYPE)[keyof typeof DRAHIM_FEE_TYPE];
export type DrahimTransactionType = (typeof DRAHIM_TRANSACTION_TYPE)[keyof typeof DRAHIM_TRANSACTION_TYPE];
export type DrahimTransactionStatus = (typeof DRAHIM_TRANSACTION_STATUS)[keyof typeof DRAHIM_TRANSACTION_STATUS];
export type DrahimOrderDirection = (typeof DRAHIM_ORDER_DIRECTION)[keyof typeof DRAHIM_ORDER_DIRECTION];
export type DrahimWithdrawalType = (typeof DRAHIM_WITHDRAWAL_TYPE)[keyof typeof DRAHIM_WITHDRAWAL_TYPE];
export type DrahimExtendedFlowEntryType = (typeof DRAHIM_EXTENDED_FLOW_ENTRY_TYPE)[keyof typeof DRAHIM_EXTENDED_FLOW_ENTRY_TYPE];

export type GetDrahimUserStatusResType = {
  bestMatchPortfolioId: string;
  partyAliasId: string;
  userStatus: DrahimUserStatus;

  consumerDetails: {
    countryOfBirth: string;
    dateOfBirth: string;
    dateOfBirthHijri: string;
    gender: DrahimGender;
    mobileNumber: string;
    nationality: string;
    unverifiedDateOfBirth: string;
    unverifiedDateOfBirthHijri: string;

    nameEn: {
      firstName: string;
      fatherName: string;
      grandFatherName: string;
      familyName: string;
      fullName: string;
    };
    nameAr: {
      firstName: string;
      fatherName: string;
      grandFatherName: string;
      familyName: string;
      fullName: string;
    };

    poiDetails: {
      firstAndLastNameEn: string;
      firstAndLastNameAr: string;
      poiIssuanceCountry: string;
      poiIssueDate: string;
      poiIssueDateHijri: string;
      poiExpiryDate: string;
      poiExpiryDateHijri: string;
      poi: {
        poiNumber: string;
        poiType: string;
      };
    };
  };

  kycDetails: {
    kycQuestions: {
      id: string;
      section: DrahimKycSection;
      titleEn: string;
      titleAr: string;
      subTitleEn?: string;
      subTitleAr?: string;
      answerType: DrahimKycAnswerType;
      regex?: string;
      validationType?: DrahimKycValidationType;
      isRequired: boolean;
      options?: {
        id: string;
        valueEn: string;
        valueAr: string;
        requiredQuestionsIds?: string[];
        extendedFlowEntryType?: DrahimExtendedFlowEntryType;
      }[];
      isConditionalQuestion?: boolean;
      group?: {
        id: string;
        titleEn: string;
        titleAr: string;
      };
    }[];
    sectionTitles: {
      id: string;
      titleEn: string;
      titleAr: string;
    }[];
  };

  terms: {
    termId: string;
    termTitleAr: string;
    termTitleEn: string;
    termUrlAr?: string;
    termUrlEn?: string;
  }[];
};

export type InitiateDrahimRegistrationResType = {
  status: DrahimRegistrationStatus;
};

export type InitiateDrahimRegistrationReqType = {
  action: string;
};

export type ExecuteDrahimRegistrationReqType = {
  govData: {
    dateOfBirth: string;
    firstNameAr: string;
    firstNameEn: string;
    gender: DrahimGovGender;
    identifierType: string;
    lastNameAr: string;
    lastNameEn: string;
    nationalityIsoCode: string;
    personalId: string;
    personalIdExpiryDate: string;
    phone: string;
    placeOfBirth: string;
    secondNameAr: string;
    secondNameEn: string;
    status?: DrahimValidityStatus;
    thirdNameAr: string;
    thirdNameEn: string;
    additionalPhone?: string;
  };
  questionnaire: {
    acceptedTermIds: string[];
    dynamicAnswers: {
      questionId: string;
      values?: string[];
    }[];
  };
};

export type ExecuteDrahimRegistrationResType = {
  userId: string;
  drahimUserId: string;
  bestMatchPortfolioId: string;
  drahimUserStatus: DrahimUserStatus;
  suggestedRiskLevel: DrahimRiskLevel;
  accounts: {
    id: string;
    name: string;
    assets: string;
    companies: string;
    weights: string;
    iban: string;
    balance: number;
    userCost: number;
    changeValue: number;
    changePercentage: number;
    isDefault: boolean;
    isRegistered: boolean;
    consented: boolean;
    consentDate: string;
    createdAt: string;
    updatedAt: string;
    registerationDate: string;
    accountType: {
      id: string;
      name: { en: string; ar: string };
      description: { en: string; ar: string };
      riskLevel: DrahimRiskLevel;
      averageAnnualReturn: number;
      maximumHistoricalReturn: number;
      maximumDrawdown: number;
      standardDeviation: number;
    };
  }[];
};

export type AccountTypeResource = {
  id?: string;
  name: { en: string; ar: string };
  description: { en: string; ar: string };
  riskLevel?: DrahimRiskLevel;
  averageAnnualReturn: number;
  maximumHistoricalReturn: number;
  maximumDrawdown: number;
  standardDeviation: number;
  notableCompanies: string;
  weights: string;
};

export type GetDrahimPortfoliosResType = {
  portfolios: AccountTypeResource[];
};

export type GovDataResource = {
  additionalPhone?: string;
  dateOfBirth: string;
  firstNameAr: string;
  firstNameEn: string;
  gender: DrahimGovGender;
  identifierType: DrahimIdentifierType;
  lastNameAr: string;
  lastNameEn: string;
  nationalityIsoCode: string;
  personalId: string;
  personalIdExpiryDate: string;
  phone: string;
  placeOfBirth: string;
  secondNameAr: string;
  secondNameEn: string;
  status?: DrahimValidityStatus;
  thirdNameAr: string;
  thirdNameEn: string;
};

export type DrahimNLUserResource = {
  acceptedTermIds?: string;
  accountsCount?: number;
  bestMatchPortfolioId?: string;
  canOpenAccount?: boolean;
  changePercentage?: number;
  drahimUserId?: string;
  drahimUserStatus?: DrahimNLUserStatus;
  failureReason?: string;
  govData?: GovDataResource;
  partyAliasId?: string;
  questionnaireExpireAt?: string;
  questionnaireStatus?: DrahimValidityStatus;
  status?: DrahimRegistrationStatus;
  suggestedRiskLevel?: DrahimRiskLevel;
  totalBalance?: number;
  totalChange?: number;
  totalCost?: number;
};

export type GetDrahimUserDetailsResType = {
  drahimNLUser: DrahimNLUserResource;
};

export type LocalizedText = { ar: string; en: string };

export type AssetClassResource = {
  id?: string;
  label?: LocalizedText;
  color_hex?: string;
  description?: LocalizedText;
  notable_companies?: string[];
};

export type SymbolResource = {
  id?: string;
  asset_class?: AssetClassResource;
  label?: LocalizedText;
  ticker?: string;
};

export type PortfolioWeightResource = {
  symbol?: SymbolResource;
  percent?: number;
};

export type PortfolioResource = {
  id?: string;
  name?: LocalizedText;
  description?: LocalizedText;
  average_annual_return?: number;
  maximum_drawdown?: number;
  maximum_historical_return?: number;
  standard_deviation?: number;
  risk_level?: string;
  weights?: PortfolioWeightResource[];
  portfolio_notable_companies?: string[];
};

export type AccountAssetResource = {
  symbol?: SymbolResource;
  qty?: number;
  latest_price?: number;
  percent_of_account?: number;
  value?: number;
};

export type AccountResource = {
  id?: string;
  portfolio?: PortfolioResource;
  name?: string;
  user_cost?: number;
  assets?: AccountAssetResource[];
  iban?: string;
  created_at?: string;
  updated_at?: string;
  is_default_name?: boolean;
  balance?: number;
  change_value?: number;
  change_percentage?: number;
};

export type ListDrahimAccountsReqType = {
  limit?: number;
  offset?: number;
};

export type ListDrahimAccountsResType = {
  total_count: number;
  result_list: AccountResource[];
};

export type GetDrahimAccountByIdReqType = {
  accountId: string;
};

export type GetDrahimAccountByIdResType = AccountResource;

export type CreateDrahimAccountReqType = {
  consentForHigherRiskInvestment: boolean;
  portfolioId: string;
};

export type UserAccountResource = {
  accountType?: AccountTypeResource;
  assets?: string;
  balance?: number;
  changePercentage?: number;
  changeValue?: number;
  companies?: string;
  consentDate?: string;
  consented?: boolean;
  createdAt?: string;
  iban?: string;
  id?: string;
  isDefault?: boolean;
  isRegistered?: boolean;
  name?: string;
  registerationDate?: string;
  updatedAt?: string;
  userCost?: number;
  weights?: string;
};

export type CreateDrahimAccountResType = {
  userAccount: UserAccountResource;
};

export type AmountResource = {
  currency: string;
  value: number;
};

export type DrahimTransferFeeResource = {
  amount: AmountResource;
  category: DrahimFeeCategory;
  feeAmount: AmountResource;
  isVisible: boolean;
  mode: DrahimFeeMode;
  originalFeeAmount: AmountResource;
  originalVatAmount: AmountResource;
  percentage?: number;
  type: DrahimFeeType;
  vatAmount: AmountResource;
};

export type ValidateWalletDrahimTransferReqType = {
  amount: AmountResource;
  sourceWalletNumber: string;
  targetAdhocBeneficiaryFullName?: string;
  targetAdhocBeneficiaryIBAN?: string;
  transactionRequestType: string;
};

export type ValidateWalletDrahimTransferResType = {
  fees: DrahimTransferFeeResource[];
};

export type ExecuteWalletDrahimTransferReqType = {
  amount: AmountResource;
  sourceWalletNumber: string;
  targetAdhocBeneficiaryBankCode: string;
  targetAdhocBeneficiaryFullName: string;
  targetAdhocBeneficiaryIBAN: string;
  targetBeneficiaryId?: string;
  transactionDescription?: string;
  transactionPurpose: string;
  transactionRequestType: string;
};

export type ExecuteWalletDrahimTransferResType = {
  newBalance: AmountResource;
  transactionReferenceId?: string;
  transactionStatus: string;
};

export type WithdrawFromDrahimAccountReqType = {
  is_full_withdraw: boolean;
  given_id: string;
  amount: number;
  iban: string;
  beneficiary_name: string | null;
  metadata?: Record<string, string>;
};

export type WithdrawFromDrahimAccountResType = {
  id?: string;
  amount?: string;
  created_at?: string;
  updated_at?: string;
};

export type CheckDrahimWithdrawalAmountReqType = {
  withdrawalAmount: number;
};

export type CheckDrahimWithdrawalAmountResType = {
  requiresNafathForWithdrawal?: boolean;
};

export type DrahimTransactionAccountResource = {
  id?: string;
  name?: string;
  iban?: string;
  created_at?: string;
  updated_at?: string;
};

export type GetDrahimTransactionByIdResType = {
  id?: string;
  source_account?: DrahimTransactionAccountResource;
  target_account?: DrahimTransactionAccountResource;
  timestamp?: string;
  amount?: number;
  type?: DrahimTransactionType;
  status?: DrahimTransactionStatus;
  timeline?: unknown[];
};

export type ListDrahimTransactionsReqType = {
  account_ids?: string[];
  transaction_type?: DrahimTransactionType[];
  transaction_status?: DrahimTransactionStatus[];
  order_direction?: DrahimOrderDirection;
  limit?: number;
  offset?: number;
};

export type DrahimTransactionResource = {
  id?: string;
  account_id?: string;
  timestamp?: string;
  amount?: number;
  type?: DrahimTransactionType;
  status?: DrahimTransactionStatus;
};

export type ListDrahimTransactionsResType = {
  total_count: number;
  result_list: DrahimTransactionResource[];
};
