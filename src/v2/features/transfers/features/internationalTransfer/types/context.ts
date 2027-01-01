/**
 * Context and state types for International Transfer
 */

import {LabelTranslationType} from 'src/v2/components/atoms/text';
import type {IAmountLabelProps} from 'src/v2/components/atoms/amountLabel';
import {InternationalTransferScreenNames} from './screens';
import {
  IBeneficiaryDetails,
  IBeneficiaryDetailsResponse,
  ITransactionResultData,
} from 'src/v2/features/transfers/business/types';
import type {IWallet} from '../../beneficiaries/types';

/**
 * OTP Details structure
 */
export interface IOTPDetails {
  purpose: string;
  params: Record<string, string | number>;
}

/**
 * Validate response structure (varies by MTO)
 */
export interface IValidateResponse {
  amlTransactionCheckId?: string;
  sourceAmount?: {value: number; currency?: string};
  feeInfo?: Record<string, unknown>;
  exchangeRate?: number;
  [key: string]: unknown;
}

/**
 * Execute data structure (varies by MTO)
 */
export interface IExecuteData {
  amlTransactionCheckId?: string;
  sendAmount?: number;
  [key: string]: unknown;
}

/**
 * Result data structure
 */
export interface IResultData {
  sendAmt?: number;
  receivedAmt?: number;
  sendAmtTotal?: number;
  netAmount?: ITransactionResultData['netAmount'];
  TotalAmount?: ITransactionResultData['TotalAmount'];
  vCashAmount?: number;
  sourceAmount?: {value?: number; currency?: string};
  fees?: number;
  vat?: number;
  receivedCurrency?: string;
  transactionId?: string;
  urpayReference?: string;
  errorCode?: string;
  [key: string]: unknown;
}

/**
 * Confirmation data item
 */
export interface IConfirmationDataItem {
  label: string | {key: string};
  value?: string | number;
  currency?: string | {key: string};
  type?: 'amount';
  bold?: boolean;
}

/**
 * Selected MTO snapshot (UI-layer)
 *
 * This is a cached snapshot of the selected MTO estimates at selection time.
 * It's used mainly as a baseline (e.g. fee/exchange-rate change banner) and for re-transfer prefilling.
 */
export interface ISelectedMTO {
  MTOName?: string;
  MTOFees?: number;
  exchangeRate?: string | number;
  sendAmount?: number;
  sendAmountIncludeFeesAndVat?: number;
  receiveAmount?: number;
  receiveAmountIncludeFeesAndVat?: number;
}

/**
 * Transfer Journey Mode
 */
export enum TransferJourneyMode {
  TRANSFER = 'transfer',
  ESTIMATOR = 'estimator', // Price Estimator with full transfer
  GLOBAL_WALLET = 'globalWallet', // Global Wallet Transfer
  GLOBAL_WALLET_SERVICE = 'globalWalletService',
}

/**
 * International Transfer Context States
 */
export interface IInternationalTransferStates {
  // Journey mode
  journeyMode?: TransferJourneyMode;

  // Transfer selection fields (always available, filled from different sources based on mode)
  receiverCountry?: {
    countryCode: string;
  };
  receiverCurrency?: {
    currencyIso3Code: string;
  };

  // Beneficiary info
  beneficiaryId: string;
  beneficiaryDetails?: IBeneficiaryDetails;
  refreshBeneficiaries?: () => void;
  globalWallet?: IWallet;

  // Amount & currency
  amount: string;
  convertedAmount?: number;
  fromSAR: boolean;

  // Transfer options
  /** Selected MTO id (adapter key). */
  selectedMtoId?: string;
  vCashAmount?: number;
  deliveryOption?: string; // Can be set from params, beneficiaryDetails, or user selection
  includeFeesAndVatOnSender: boolean;
  paymentReferenceValue?: string;
  paymentSourceValue?: string;

  scrollEnabled: boolean;
  loading?: boolean;

  // Transfer details
  sendAmount?: number;
  sendAmountIncludeFeesAndVat?: number;
  receiveAmount?: number;
  receiveAmountIncludeFeesAndVat?: number;
  exchangeRate?: number;
  fees?: number;
  vat?: number;
  selectedMTO?: ISelectedMTO;

  // Purpose & validation
  purposeOfTransfer?: string;
  xAmlSecurityToken?: string;
  errorCode?: string | null;
  mtoBlockErrorCode?: string;
  showFeeChangeModal?: boolean;
  amlTransactionCheckId?: string;
  promoCode?: string; // Applied promo code (set by PromoCode component)

  // Result data
  resultData?: IResultData;
  validateResponse?: IValidateResponse;
  executeData?: IExecuteData;
  OTP_Details?: IOTPDetails;
  transferParameters?: Record<string, unknown>;
  confirmationData?: IConfirmationDataItem[];
  walletName?: string; // For MoneyGram agent name or WU wallet name

  //extra AML data for the transfer
  amlExtraData?: Record<string, unknown>;
  
  // Helper functions
  closeModal?: () => void;
  openApplyFeesInfo?: () => void;
  openInfo?: (data: unknown) => void;
  openTFPRIModal?: () => void;

  retryCheck?: () => void;
  isBlockedOrUnderReview?: boolean;
  getBeneficiaryDetails?: (id: string, refresh?: boolean) => Promise<void>;
  setValues?: (values: Partial<IInternationalTransferStates>) => void;
  goToScreen?: (screen: InternationalTransferScreenNames, params?: object) => void;
  onNext?: () => Promise<void>;
  openWUDeclaration?: () => void;
  onWUDeclarationConfirm?: () => void;
}

/**
 * International Transfer Props
 */
export interface IInternationalTransferProps {
  beneficiaryId?: string;
  beneficiaryDetails?: IBeneficiaryDetailsResponse;
  refreshBeneficiaries?: () => void;
  initialStep?: number;
  includeFeesAndVatOnSender?: boolean;
  // Route param: historically this is an object snapshot, not a string
  selectedMTO?: ISelectedMTO | Record<string, unknown>;
  journeyMode?: TransferJourneyMode;
  reTransferDetails?: {
    amount: number;
    convertedAmount: number;
    MTO: string;
    fromSAR: boolean;
    deliveryOption: string;
    exchangeRate: string;
  };
}

/**
 * OTP Details Context
 */
export interface IOTPDetailsContext {
  sendAmountIncludeFeesAndVat?: number;
  beneficiaryDetails?: IBeneficiaryDetailsResponse;
}

/**
 * OTP Mapping Result
 */
export interface IOTPMappingResult {
  OTP_Details: any;
  validateResponse?: any;
  executeData?: any;
  deliveryOption?: string;
  headers?: any;
}

/**
 * Card Data Item
 */
export interface ICardDataItem {
  id: string;
  title: LabelTranslationType | string;
  amount?: string;
  amountProps?: Partial<IAmountLabelProps>;
  currency?: string;
  subtitle?: LabelTranslationType | string;
  trailingIconProps?: {
    name: string;
    width?: number;
    height?: number;
    fill?: string;
    onPress: () => void;
  };
}

/**
 * Amount Calculation Parameters
 */
export interface IAmountCalculationParams {
  fromSAR: boolean;
  includeFeesAndVatOnSender: boolean;
  sendAmount?: number;
  sendAmountIncludeFeesAndVat?: number;
  receiveAmount?: number;
  receiveAmountIncludeFeesAndVat?: number;
  receiverCurrency?: string;
}

/**
 * Amount Calculation Result
 */
export interface IAmountCalculationResult {
  senderDebitAmount?: number;
  receiverAmount?: number;
  receiverCurrency?: string;
  sarDisplayAmount?: string;
  receiverDisplayAmount?: string;
}

/**
 * Error Handling Result
 */
export interface IErrorHandlingResult {
  handled: boolean;
  shouldShowFeeChangeModal?: boolean;
  shouldShowDOBModal?: boolean;
  shouldNavigateToEnterAmount?: boolean;
  shouldNavigateToTransferFee?: boolean;
  shouldOpenRemainingBalanceModal?: boolean;
  shouldOpenTFPRIModal?: boolean;
}

/**
 * Promo code context values structure
 */
export interface IPromoCodeContextValues {
  validateResponse: unknown;
  resultData: Record<string, unknown>;
  OTP_Details?: {purpose: string; params: Record<string, string>};
  executeData?: unknown;
  transferParameters?: Record<string, unknown>;
}

/**
 * Promo code context mapper result
 */
export interface IPromoCodeContextMapperResult {
  contextValues: IPromoCodeContextValues;
  headers?: Record<string, unknown>;
  discount?: number;
  isValidPromoCode: boolean;
}

/**
 * Validation context values structure
 */
export interface IValidationContextValues {
  xAmlSecurityToken?: string;
  amlTransactionCheckId?: string;
  validateResponse?: unknown;
  OTP_Details?: any;
  executeData?: unknown;
  deliveryOption?: string;
  errorCode?: string | null;
  showFeeChangeModal?: boolean;
  resultData?: any;
}

/**
 * Validation context mapper result
 */
export interface IValidationContextMapperResult {
  contextValues: IValidationContextValues;
  headers?: Record<string, unknown>;
}

/**
 * Transaction details parameters
 */
export interface ITransactionDetailsParams {
  beneficiaryDetails: IBeneficiaryDetailsResponse;
  mto: string;
  resultData: any;
  receiverName: string;
  walletName?: string;
  t: (key: string) => string;
}
