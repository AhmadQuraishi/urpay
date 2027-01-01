import {SurveyStatusType, SurveyTemplateType} from '../constants/constants';

export interface Amount {
  value: number;
  currency: string;
  valueWithVatAndFee?: number;
  valueWithVatAndFeeCurrency?: string;
  originalLocalValue?: number;
  originalLocalCurrency?: string;
}

export interface CashbackDetails {
  cashbackAmount: Amount;
  cashbackPercentage: number;
}

export enum TransactionType {
  CREDIT = 'CREDIT',
  DEBIT = 'DEBIT',
}

export interface BaseTransaction {
  serviceType?: string;
  transactionReferenceId: string;
  UTI?: string;
  transactionRequestType: string;
  amount: Amount;
  originalAmount: Amount;
  transactionType: string;
  transactionDateAndTime: string;
  status: string;
  feeAmount?: Amount;
  vatAmount?: Amount;
  externalTransactionId?: string;
  parentTransactionReferenceNumber?: string;
}

export interface CounterpartyInfo {
  counterpartMobileNumber?: string;
  counterpartPartyNameAr?: string;
  counterpartPartyNameEn?: string;
  counterpartPartyImage?: string;
  counterpartBeneficiaryId?: string;
  counterpartBeneficiaryName?: string;
  counterpartIBAN?: string;
  targetBenificiaryMobileNumber?: string;
  remitterName?: string;
}

export interface ConsumerTransactionInfo {
  transactionReferenceId: string;
  transactionRequestType: string;
  amount: Amount;
  originalAmount: Amount;
  transactionType: string;
  transactionDateAndTime: string;
  counterpartPartyNameAr: string;
  counterpartPartyNameEn: string;
  feeAmount: Amount;
  vatAmount: Amount;
  externalTransactionId: string;
  counterpartBeneficiaryId: string;
  status: string;
  cashbackDetails: CashbackDetails;
  originalLocalAmount: Amount;
  counterpartBeneficiaryName: string;
  isValidForDispute: boolean;
  initialExternalTransactionId: string;
  additionalExternalTransactionId?: string;
  externalTransactionStatus: string;
  mtoFeesAmount: Amount;
  mgExternalTransactionStatusDate: string;
  exchangeRateApplied: number;
  rate: number;
}

// For SAWA_RECHARGE - cardSuffix contains detailed transaction info
export interface CardSuffixDetails {
  transactionReferenceId: string;
  transactionRequestType: string;
  amount: Amount;
  originalAmount: Amount;
  transactionType: string;
  transactionDateAndTime: string;
  counterpartPartyNameAr: string;
  counterpartPartyNameEn: string;
  feeAmount: Amount;
  vatAmount: Amount;
  externalTransactionId: string;
  counterpartBeneficiaryId: string;
  status: string;
  cashbackDetails: CashbackDetails;
  originalLocalAmount: Amount;
  counterpartBeneficiaryName: string;
  targetBenificiaryMobileNumber?: string;
  isValidForDispute: boolean;
  mtoFeesAmount?: Amount;
}

export interface CardInfo {
  cardSuffix?: string | CardSuffixDetails; // Can be string OR object in SAWA_RECHARGE
  maskedPAN?: string;
  vpan?: string;
  MCC?: string;
  cardMerchantName?: string;
  merchantName?: string;
  cardAcceptorLocation?: string;
  tokenRequesterId?: string;
  acquirerCountry?: string;
  acquirerFinancialEntity?: string;
}

export interface BillInfo {
  billNumber?: string;
  billerId?: string;
  billerName?: string;
  billingAccount?: string;
}

export interface MoneyTransferOperator {
  agentId?: string;
  agentName?: string;
  dynamicFields?: string;
  payingBranchName?: string;
  PayingBranchName?: string;
  bankName?: string;
  walletFullName?: string;
  deliveryOption?: string;
  mgDeliveryOption?: string;
  mgCountryCode?: string;
  updateDate?: string;
  approveDate?: string;
  updateUser?: string;
  createUser?: string;
  approveUser?: string;
  createDate?: string;
  createAndUpdateDetails?: {
    createUser: string;
    createDate: string;
    updateUser: string;
    updateDate: string;
    approveUser: string;
    approveDate: string;
  };
}

export interface BeneficiaryDetails {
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
    identity: Record<string, unknown>;
    receiverCurrency: string;
    relationship: string;
    receiverPhoneCountryCode: string;
    moneyTransferOperators: string;
    deliveryOption: string;
    createAndUpdateDetails: {
      createUser: string;
      createDate: string;
      updateUser: string;
      updateDate: string;
      approveUser: string;
      approveDate: string;
    };
  };
  moneyTransferOperators: {
    moneyGram?: {
      dynamicFields: string;
      deliveryOption: string;
      mgDeliveryOption: string;
      mgCountryCode: string;
      agentName?: string;
      createAndUpdateDetails: {
        createUser: string;
        createDate: string;
        updateUser: string;
        updateDate: string;
        approveUser: string;
        approveDate: string;
      };
    };
    ria?: {
      updateDate: string;
      approveDate: string;
      updateUser: string;
      createUser: string;
      approveUser: string;
      createDate: string;
    };
    westernUnion?: {
      updateDate: string;
      approveDate: string;
      updateUser: string;
      createUser: string;
      approveUser: string;
      createDate: string;
      walletFullName?: string;
      bankName?: string;
    };
    transfast?: MoneyTransferOperator;
    hostToHost?: {
      bank?: { bankNameEn?: string };
      wallet?: {
        walletName: string;
        walletOperator: string;
        mobileCountryCode: string;
        walletNumber: string;
      };
    };
  };
}

export interface AdditionalDetails {
  cashbackDetails?: CashbackDetails;
  originalLocalAmount?: Amount;
  tagPage?: string;
  isSplittable?: boolean;
  isValidForDispute?: boolean;
  claimId?: string;
  transactionDescription?: string;
  externalTransactionStatus?: string;
  externalState?: string;
  deliveryOption?: string;
  // For SAWA_RECHARGE
  rechargeStatus?: string;
  statusSawa?: string;
  // For beneficiary-related transactions
  beneficiaryId?: string;
  beneficiaryDetails?: BeneficiaryDetails;
  // For international transfers
  consumerTransactionInfo?: ConsumerTransactionInfo;
  // For MoneyGram, WesternUnion, Ria, Transfast etc.
  musanedResponse?: MusanedTransactionDetailsResponse['body'];
}

export interface Transaction
  extends
    BaseTransaction,
    CounterpartyInfo,
    CardInfo,
    BillInfo,
    AdditionalDetails {}

export interface EnrichedTransaction extends Transaction {
  amount: Amount;
}

export interface BasePaginationParams {
  offset: number;
  limit: number;
}

export interface BaseDateRangeParams {
  dateFrom?: string;
  dateTo?: string;
}

export interface BaseAmountRangeParams {
  amountFrom?: number;
  amountTo?: number;
}

export interface BaseWalletParams {
  walletNumber: string;
}

export interface TransactionHistoryRequest
  extends BasePaginationParams, BaseAmountRangeParams, BaseDateRangeParams {
  walletNum: string;
  transactionCategory?: string;
  cardProduct?: string;
  transactionRequestType?: string;
  vpan?: string;
  targetBenificiaryId?: string;
  externalTransactionStatus?: string;
  isInternationalTransactionsRequired?: boolean;
  billerId?: string;
  billingAccount?: string;
  billNumber?: string;
  counterpartMobileNumber?: string;
  counterpartPartyId?: string;
  transactionType?: string; // CREDIT or DEBIT
}

export interface TransactionHistoryEnrichedRequest extends TransactionHistoryRequest {
  walletNumber: string;
  minAmount?: number;
  maxAmount?: number;
  cardIds?: string[];
  isSplittable?: boolean;
  search?: string;
  lang?: string;
}

export interface TransactionDetailsRequest extends BaseWalletParams {
  trxRefNum: string;
}

export interface CardTransactionDetailsRequest extends BaseWalletParams {
  transactionReferenceNumber: string;
}

export interface BaseResponse<T> {
  withError: boolean;
  errorCode?: string;
  body: T | null;
}

export interface TransactionHistoryResponse {
  transactionsCount: number;
  transactions: EnrichedTransaction[];
}

export interface TransactionDetailsResponse {
  transaction: EnrichedTransaction | null;
  additionalDetails?: Record<string, unknown>;
}

export interface InternationalTransactionDetails {
  consumerTransactionInfo?: ConsumerTransactionInfo;
  beneficiaryDetails?: BeneficiaryDetails;
  moreInfoNeededFlag?: string;
}

export interface CardIdentifier {
  pan: string;
  maskedPan: string;
  vPan: string;
  seqno: number;
}

export interface CardDetails {
  responseCardIdentifier: CardIdentifier;
  expiryDate: string;
  effectiveDate: string;
  cardStatus: string;
  embossingName: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  activationDate?: string;
  lastActivity?: string;
  pinStatus?: string;
}

export interface CardProduct {
  productCode: string;
}

export interface AccountDetails {
  accountNumber: string;
  availableBalance: number;
  currency: {
    currCode: string;
    alphaCode: string;
  };
  accountStatus: string;
  creditLimit?: number;
}

export interface CardListItem {
  cardDetails: CardDetails;
  cardProduct: CardProduct;
  accountDetailsList: Array<{
    accountDetails: Partial<AccountDetails>;
  }>;
}

export interface CardsListInquiryRequest {
  consumerId: string;
}

export interface CardsListInquiryResponse {
  cardsListToken?: string;
  cardDetailsList: CardListItem[];
  accountDetailsList: Array<{
    accountDetails: AccountDetails;
  }>;
}

export interface CheckTransactionSplitShareRequest {
  transactionId: string;
  transactionRequestType: string;
}

export interface CheckTransactionSplitShareResponse {
  showSplit: boolean;
  alreadySplitted: boolean;
}

export interface MoneyGramDetailsRequest {
  transactionReferenceNumber: string;
  walletNumber: string;
}

export interface MoneyGramDetailsResponse {
  transactionRequestType?: string;
  amount?: Amount;
  [key: string]: unknown;
}

export interface MTOAdditionalInfoRequest {
  transactionId: string;
  mto: string;
  beneficiaryId?: string;
}

export interface MTOAdditionalInfoResponse {
  [key: string]: unknown;
}

export interface MoneyGramAdditionalInfoRequest {
  externalTransactionId: string;
}

export interface MoneyGramAdditionalInfoResponse {
  body?: unknown[];
}

export interface MusanedTransactionDetailsRequest {
  externalTransactionId: string;
}

export interface MusanedTransactionDetailsResponse {
  body?: {
    salaryType?: string;
    salaryDates?: string[];
    justification?: string;
    description?: string;
    laborerPoi?: {
      poiNumber?: string;
    };
  };
}

export interface SurveyStatusRequest {
  recordId: string;
  templateId: string;
}

export interface SurveyStatusResponse {
  surveyStatus?: boolean;
  templateEnabled?: boolean;
}

export interface CellViewRenderData {
  id: string;
  title: string;
  subTitle: string;
  amount: string;
  currency?: string;
  icon: {
    icon?: string;
    bg: string;
    color?: string;
    size?: number;
  };
  logoType: 'text' | 'icon' | 'img';
  type: string;
  dateTime?: string;
  transactionDateAndTime?: string;
  sortedDate?: string;
  transactionRequestType: string;
  badgeIconName?: string;
  isCashbackReward?: boolean;
  cashbackReward?: {value: number; currency: string};
  data: any;
}

export interface MappedTransactionDetails {
  id: string;
  topContainer: Array<{
    key1: string;
    value1: string;
    valueColor?: string;
    type?: string;
  }>;
  bottomContainer: Array<{
    key1: string;
    value1: string;
    valueColor?: string;
    type?: string;
    bold?: boolean;
  }>;
  actionsList: string[];
  invoiceData: {
    vat: number;
    total: number;
    type: string;
    originalValue: number;
    fees: number;
    transactionReference: string;
    currency: string;
    timeStamp: string;
  };
  internationalDetails?: InternationalTransactionDetails;
  splitInfo?: CheckTransactionSplitShareResponse;
  musanedResponse?: MusanedTransactionDetailsResponse['body'];
  moneyGramInfo?: MoneyGramAdditionalInfoResponse;
  transFastAdditionalInfo?: MTOAdditionalInfoResponse;
  wuAdditionalInfo?: MTOAdditionalInfoResponse;
  showSurvey?: boolean;
  sharedMessage?: (...args: any[]) => string;
  transactionType?: TransactionDetailsResponse;
  transactionTransformed?: CellViewRenderData;
  transaction?: Transaction;
}

export interface GenerateAccountStatementRequestReqType {
  fromDate: string;
  toDate: string;
}

export interface GenerateAccountStatementRequestResType {
  asynchronusReportFlag?: boolean;
  requestId?: string;
  requestStatus?: string;
  statementFile?: string;
}

export type GenerateAccountStatementResponse =
  BaseResponse<GenerateAccountStatementRequestResType>;

export type Survey = {
  surveyRecordExists: boolean;
  recordId?: string;
  surveyId: string;
  surveyStatus?: SurveyStatusType;
  templateEnabled?: boolean;
  templateId: SurveyTemplateType;
};

export type SurveyContextDataType = {
  answer2Other?: string;
} & SurveyAnswer;

export type SurveyAnswer = {
  surveyStatus?: SurveyStatusType;
  templateId: SurveyTemplateType;
  recordId?: string;
  answer1?: string;
  answer2?: string;
  answer3?: string;
  answer4?: string;
};

export type GetStatusReqType = {
  templateId: SurveyTemplateType;
  recordId?: string;
};

export type GetStatusResType = Survey;

export interface GetAgentNameRequest {
  agentId?: string;
  countryCode: string;
  currency: string;
  deliveryOption: string;
}

export interface GetAgentNameResponse {
  agentName?: string;
  defaultAgentId?: string;
  agents?: Array<{
    label: string;
    value: string;
  }>;
}

export interface TransactionsAPI {
  transactionHistory(
    req: TransactionHistoryRequest
  ): Promise<BaseResponse<TransactionHistoryResponse>>;
  transactionHistoryEnriched(
    req: TransactionHistoryEnrichedRequest
  ): Promise<BaseResponse<TransactionHistoryResponse>>;
  transactionDetails(
    req: TransactionDetailsRequest,
    enriched?: boolean
  ): Promise<BaseResponse<TransactionDetailsResponse>>;
  transactionDetailsInternational(
    req: TransactionDetailsRequest
  ): Promise<BaseResponse<InternationalTransactionDetails>>;
  cardTransactionDetails(
    req: CardTransactionDetailsRequest
  ): Promise<BaseResponse<TransactionDetailsResponse>>;
  getCardsListInquiry(
    req: CardsListInquiryRequest
  ): Promise<BaseResponse<CardsListInquiryResponse>>;
  checkTransactionSplitShare(
    req: CheckTransactionSplitShareRequest
  ): Promise<CheckTransactionSplitShareResponse>;
  getMoneyGramDetails(
    req: MoneyGramDetailsRequest
  ): Promise<MoneyGramDetailsResponse>;
  getInternationalDetail(
    req: TransactionDetailsRequest
  ): Promise<InternationalTransactionDetails>;
  getMTOAdditionalInfo(
    req: MTOAdditionalInfoRequest
  ): Promise<MTOAdditionalInfoResponse>;
  moneyGramAdditionalInfo(
    req: MoneyGramAdditionalInfoRequest
  ): Promise<MoneyGramAdditionalInfoResponse>;
  musanedTransactionDetails(
    req: MusanedTransactionDetailsRequest
  ): Promise<MusanedTransactionDetailsResponse>;
  getSurveyStatus(
    req: SurveyStatusRequest
  ): Promise<BaseResponse<SurveyStatusResponse>>;
  getAgentName(
    req: GetAgentNameRequest
  ): Promise<BaseResponse<GetAgentNameResponse>>;
}
