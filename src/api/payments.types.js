// @flow
import type {APIResponseType} from '../util/types';

export interface PaymentsInterface {
  initiateCardTopUp(
    req: InitiateCardTopUpReqType
  ): Promise<{body: InitiateCardTopUpResType} & APIResponseType>;

  validateCardTopUp(
    req: ValidateCardTopUpReqType
  ): Promise<{body: ValidateCardTopUpResType} & APIResponseType>;

  confirmCardTopUp(
    req: ConfirmCardTopUpReqType
  ): Promise<{body: ConfirmCardTopUpResType} & APIResponseType>;

  executeApplePay(
    req: ExecuteApplePayReqType
  ): Promise<{body: ExecuteApplePayResType} & APIResponseType>;

  loyaltyPointTopupValidate(
    req: LoyaltyPointTopupValidateReqType
  ): Promise<{body: LoyaltyPointTopupValidateResType} & APIResponseType>;

  loyaltyPointTopupInitiat(
    req: LoyaltyPointTopupInitiateReqType
  ): Promise<{body: LoyaltyPointTopupInitiateResType} & APIResponseType>;

  loyaltyPointTopupConfirm(
    req: LoyaltyPointTopupConfirmReqType
  ): Promise<{body: LoyaltyPointTopupConfirmResType} & APIResponseType>;

  getConsumerSavedCard(
    req: GetConsumerSavedCardReqType
  ): Promise<{body: GetConsumerSavedCardResType} & APIResponseType>;

  createSavedCard(
    req: CreateSavedCardReqType
  ): Promise<{body: CreateSavedCardResType} & APIResponseType>;

  deleteSavedCard(
    req: DeleteSavedCardReqType
  ): Promise<{body: DeleteSavedCardReqType} & APIResponseType>;

  updateSavedCard(
    req: UpdateSavedCardReqType
  ): Promise<{body: UpdateSavedCardResType} & APIResponseType>;

  getLoyaltyBalance(
    req: LoyaltyBalanceReqType
  ): Promise<{body: LoyaltyBalanceResType} & APIResponseType>;

  getSawaTransactionDetails(
    req: sawaTransactionDetailsReqType
  ): Promise<{body: sawaTransactionDetailsResType} & APIResponseType>;

  UpdateTopupReminder(UpdateTopupReminderReqType): Promise<any>;

  GetTopupReminderNotification(
    GetTopupReminderNotificationReqType
  ): Promise<{body: GetTopupReminderNotificationResType} & APIResponseType>;

  GetAutoTopupDetails(): Promise<
    {body: AutoTopupDetailsResType} & APIResponseType,
  >;

  CancelAutoTopup(): Promise<{body: any} & APIResponseType>;

  UpdateAutoTopup(
    req: UpdateAutoTopupReqType
  ): Promise<{body: UpdateAutoTopupReqType} & APIResponseType>;

  InitiateEnableMIT(
    InitiateEnableMITReqType
  ): Promise<{body: InitiateEnableMITResType} & APIResponseType>;

  ConfirmEnableMIT(
    ConfirmEnableMITReqType
  ): Promise<{body: any} & APIResponseType>;
}

export type InitiateCardTopUpReqType = {
  walletNum: string,
  consumerId: string,
  txnRequestType: string,
  amt: number,
  currency: string,
  cardNetwork: string,
  cardNum: string,
  cardHolderName: string,
  cvv2: string,
  expiryDate: string,
  displayNumber: string,
  type: string,
  setPrimaryFlag: boolean,
  savedCardInfo?: {
    cardId: string,
    cvv2: string,
  },
  saveCardFlag?: string,
  browserLanguage: string,
  browserColorDepth: string,
  browserScreenHeight: string,
  browserScreenWidth: string,
  browserJavaEnabled: string,
  browserTZ: string,
  jsEnabled: string,
};

export type InitiateCardTopUpResType = {
  txnRefNum: string,
  paymentRefNum: string,
  require3DSecurity: boolean,
  callBack3DSecurityURL?: string,
  status?: string,
  amt: number,
  currency: string,
  paymentReferenceNumber: string,
  transactionReferenceId: string,
};

export type ValidateCardTopUpReqType = {
  walletNum: string,
  amt: number,
  currency: string,
  transactionRequestType: string,
};
export type ValidateCardTopUpResType = {
  feeCategory: string,
  feeAmt: {value: number, currency: string},
  percentage?: number,
  paymentType: string,
  vatAmt: {value: number, currency: string},
}[];

export type ConfirmCardTopUpReqType = {
  amt: number | string,
  currency: string,
  walletNum: string,
  txnRefNum: string,
  paymentRefNum: string,
};

export type ConfirmCardTopUpResType = {
  status: string,
};

export type ExecuteApplePayReqType = {
  walletNum: string,
  amt: number,
  currency: string,
  applePayToken: string,
  paymentData: string,
  displayNumber: string,
  transactionRequestType: string,
  cardSuffix: string,
  cardNetwork: string,
  cardType: string,
};

export type ExecuteApplePayResType = {
  status: string,
  txnRefNum: string,
};

export type GetConsumerSavedCardReqType = {
  consumerPartyId?: string,
  consumerUserId?: string,
  savedCardId?: string,
};

export type GetConsumerSavedCardResType = Array<ConsumerSavedCardType>;

export type CreateSavedCardReqType = {
  type: 'Credit',
  cardAlias: string,
  isPrimary?: boolean,
  cardNumber: string,
  expiryMonth: string,
  expiryYear: string,
  cardHolderName: string,
  cardNetwork: string,
  isMitEnabled: 'YES' | 'NO',
  maskedCardNumber: string,
  recurringPaymentsCustId: string,
  savedCardId: string,
  userPGToken: string,
};

export type ConsumerSavedCardType = CreateSavedCardReqType;

export type CreateSavedCardResType = {
  savedCardId?: string,
};

export type DeleteSavedCardReqType = {
  consumerId?: string,
  walletNumber?: string,
  savedCardId: string,
};

export type DeleteSavedCardResType = {};

export type UpdateSavedCardReqType = {
  cardAlias?: string,
  isPrimary?: boolean,
  savedCardId: string,
  cardHolderName: string,
};
export type UpdateSavedCardResType = {
  savedCardId: string,
};

export type LoyaltyPointTopupValidateReqType = {
  amount: number,
  currency: string,
  txnType: string,
  walletNum: string,
  loyaltyPoints: number,
};
export type LoyaltyPointTopupValidateResType = {
  amount: number,
  currency: string,
  loyaltyPoints: number,
};

export type LoyaltyPointTopupInitiateReqType = {
  amount: number,
  currency: string,
  txnType: string,
  walletNum: string,
  loyaltyPoints: number,
};
export type LoyaltyPointTopupInitiateResType = {
  transactionReferenceId: string,
  mobileNumber: string,
  otpToken: string,
  xVerificationToken: string,
};

export type LoyaltyPointTopupConfirmReqType = {
  amount: string,
  currency: string,
  walletNum: string,
  otpValue: string,
  otpToken: string,
  txnRefNumb: string,
};
export type LoyaltyPointTopupConfirmResType = {
  transactionStatus: string,
};
export type LoyaltyBalanceReqType = {
  includeConfigurations?: boolean,
  transactionRequestType?: string,
  walletNumber?: string,
};

export type LoyaltyBalanceResType = {
  notCustomerFlg: boolean,
  balance: number,
  loyaltyPointInternalRate: number,
  maxAmountPerTransaction: {
    currency: 'string',
    value: number,
  },
  minAmountPerTransaction: {
    currency: 'string',
    value: number,
  },
};

export type sawaTransactionDetailsReqType = {
  walletNumber: string,
  transactionReferenceNumber: string,
};

export type sawaTransactionDetailsResType = {
  rechargeStatus: string,
  status: string,

  MCC: string,
  acquirerCountry: string,
  acquirerFinancialEntity: string,
  amount: {
    currency: string,
    value: 30,
  },
  billNumber: string,
  billerId: string,
  cardAcceptorLocation: string,
  cardMerchantName: string,
  cardSuffix: string,
  cashbackDetails: {
    cashbackAmount: {
      currency: string,
      value: number,
    },
    cashbackPercentage: number,
  },
  counterpartBeneficiaryId: string,
  counterpartIBAN: string,
  counterpartMobileNumber: string,
  counterpartPartyImage: string,
  counterpartPartyNameAr: string,
  counterpartPartyNameEn: string,
  externalTransactionId: string,
  feeAmount: {
    currency: string,
    value: number,
  },
  isSplittable?: boolean,
  isValidForDispute: true,
  maskedPAN: string,
  originalAmount: {
    currency: string,
    value: number,
  },
  originalLocalAmount: {
    currency: string,
    value: number,
  },
  parentTransactionReferenceNumber: string,
  remitterName: string,
  status: string,
  tokenRequesterId: string,
  transactionDateAndTime: string,
  transactionDescription: string,
  transactionReferenceId: string,
  transactionRequestType: string,
  transactionType: string,
  vatAmount: {
    currency: string,
    value: number,
  },
  vpan: string,
};

export type UpdateTopupReminderReqType = {
  isNotificationEnabled: boolean,
  userMinimumBalance: number,
  walletNumber: string,
};

export type GetTopupReminderNotificationReqType = {
  walletNumber: string,
};

export type GetTopupReminderNotificationResType = {
  isNotificationEnabled: boolean,
  userMinBalance: number,
  minAmountLimit: number,
  maxAmountLimit: number,
  isCardAutoTopupEnabled: boolean,
};

export type AutoTopupCardType = {
  autoTopupAmount: number,
  cardId: string,
  countofConsecutiveTopupFailure: number,
  disableReason: string,
  isCardAutoTopupEnabled: boolean,
  minimumWalletAmount: number,
  nextAttemptSchedule: string,
  walletNumber: string,
};

export type AutoTopupDetailsResType = {
  cardAutoTopUp: AutoTopupCardType,
  isTopupReminderEnabled: boolean,
  maxAutoTopupAmountLimit: number,
  maxWalletAmountLimit: number,
  minAutoTopupAmountLimit: number,
  minWalletAmountLimit: number,
};

export type InitiateEnableMITReqType = {
  walletNumber: string,
  cardNetwork: string,
  CardInfo?: {
    cvv2: string,
    cardNumber: string,
    cardHolderName: string,
    expiryMonth: string,
    expiryYear: string,
    cardSuffix: string,
    type: string,
    isPrimary: boolean,
    cardAlias: string,
  },
  savedCardInfo?: {
    cardId: string,
    cvv2: string,
  },
  saveCardFlag: boolean,
};

export type InitiateEnableMITResType = {
  savedCardId: string,
  secure3DCallbackURL: string,
  paymentReferenceNumber: string,
  transactionReferenceId: string,
};

export type ConfirmEnableMITReqType = {
  walletNumber: string,
  transactionId: string,
  savedCardId: string,
  transactionReferenceId: string,
  paymentReferenceNumber: string,
};

export type UpdateAutoTopupReqType = {
  autoTopupAmount: number,
  cardId: string,
  isCardAutoTopupEnabled: boolean,
  minimumWalletAmount: number,
};
