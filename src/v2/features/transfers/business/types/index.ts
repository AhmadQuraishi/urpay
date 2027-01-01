/**
 * Business logic types for Transfers module
 *
 * ⚠️ IMPORTANT: This file exports business-level types ONLY.
 * For UI-specific types, import from the features' respective type files.
 */

import {IBeneficiaryDetails} from '../services/types';
import {BeneficiaryField} from '../../api/BeneficiaryRequiredFields.types';
import {RequiredFieldsResponse} from './RequiredFieldTypes';

export * from '../services/types';
export * from './RequiredFieldTypes';

/**
 * Bank information from MTO
 */
export interface IMTOBank {
  bankCode: string;
  bankId: string;
  bankNameEn?: string;
  bankNameAr?: string;
}

/**
 * Country information
 */
export interface ICountry {
  countryCode: string;
  countryIso3Code?: string;
  countryName: string;
  countryNameEn?: string;
  countryNameAr?: string;
  isMostUsed?: boolean;
}

/**
 * Delivery option for international transfers
 */
export interface IDeliveryOption {
  value: string;
  label: string;
}

/**
 * Currency information
 */
export interface ICurrency {
  currencyIso3Code: string;
  currencyName: string;
}

/**
 * Money Transfer Organization type
 */
export enum MTO {
  TransFast = 'TransFast',
  H2H = 'H2H',
  MoneyGram = 'MoneyGram',
  Ria = 'Ria',
  WesternUnion = 'WU',
}


export const MTO_SERVICE_PROVIDERS: Record<MTO, string> = {
  [MTO.MoneyGram]: 'MONEY_GRAM',
  [MTO.WesternUnion]: 'WU',
  [MTO.TransFast]: 'TRANSFAST',
  [MTO.H2H]: 'H2H',
  [MTO.Ria]: 'RIA',
};

/**
 * Beneficiary details response from API
 */
export interface IBeneficiaryDetailsResponse extends IBeneficiaryDetails {
  firstName?: string;
  lastName?: string;
  fullName?: string;
  bankName?: string;
  bankCode?: string;
  accountNumber?: string;
  swiftCode?: string;
  iban?: string;
  country?: string;
  currency?: string;
  transferMethod?: string;
  [key: string]: any;
}

/**
 * MTO-specific response format
 */
export interface IMTOResponse {
  withError?: boolean;
  body?: any;
  errorCode?: string;
}

/**
 * Supported MTOs configuration
 */
export interface IMTOConfig {
  id: MTO;
  name: string;
  enabled: boolean;
}

/**
 * ============================================================================
 * Price Estimation Types
 * ============================================================================
 */

/**
 * Parameters for price estimation
 */
export interface IEstimatePriceParams {
  mto?: MTO;
  sourceAmount?: number;
  sourceCurrency?: string;
  destCurrency?: string;
  deliveryOption?: string;
  country?: string;
  bankId?: string;
  [key: string]: any;
}

/**
 * Result from price estimation
 */
export interface IPriceEstimateResult {
  withError?: boolean;
  success?: boolean;
  sendAmount?: number;
  sendAmountIncludeFeesAndVat?: number;
  receiveAmount?: number;
  receiveAmountIncludeFeesAndVat?: number;
  exchangeRate?: string;
  fee?: number;
  vat?: number;
  deliveryOption?: string;
  foreignCurrency?: string;
  body?: {
    exchangeRate?: number;
    fees?: number;
    amount?: number;
    destAmount?: number;
    [key: string]: any;
  };
  errorCode?: string;
  [key: string]: any;
}

/**
 * ============================================================================
 * Validation Types
 * ============================================================================
 */

/**
 * Parameters for transfer validation
 */
export interface IValidateTransferParams {
  mto?: MTO;
  beneficiaryId?: string;
  sourceAmount?: number;
  sourceCurrency?: string;
  destCurrency?: string;
  deliveryOption?: string;
  beneficiaryDetails?: any;
  country?: string;
  bankId?: string;
  vCashAmount?: number;
  [key: string]: any;
}

/**
 * Result from transfer validation
 */
export interface IValidationResult {
  withError?: boolean;
  success?: boolean;
  validateResponse?: any;
  xAmlSecurityToken?: string;
  amlTransactionCheckId?: string;
  OTP_Details?: any;
  body?: {
    token?: string;
    validationToken?: string;
    [key: string]: any;
  };
  errorCode?: string;
  [key: string]: any;
}

/**
 * ============================================================================
 * Execution Types
 * ============================================================================
 */

/**
 * Parameters for transfer execution
 */
export interface IExecuteTransferParams {
  mto?: MTO;
  beneficiaryId?: string;
  sourceAmount?: number;
  sourceCurrency?: string;
  destCurrency?: string;
  deliveryOption?: string;
  validationToken?: string;
  transactionReference?: string;
  vCashAmount?: number;
  [key: string]: any;
}

/**
 * Result from transfer execution
 */
export interface IExecutionResult {
  withError?: boolean;
  success?: boolean;
  resultData?: ITransactionResultData;
  error?: string;
  errorCode?: string;
  body?: ITransactionResultData;
  [key: string]: any;
}

/**
 * Transaction result data returned from execution
 */
export interface ITransactionResultData {
  transactionReference?: string;
  mtoReference?: string;
  status?: string;
  TotalAmount?: number;
  vCashAmount?: number;
  netAmount?: {
    currency?: string;
    value?: number;
  };
  targetAmount?: {
    currency?: string;
    value?: number;
  };
  sourceAmount?: {
    currency?: string;
    value?: number;
  };
  [key: string]: any;
}

/**
 * ============================================================================
 * Missing Beneficiary Fields Types
 * ============================================================================
 */

/**
 * Parameters for checking missing beneficiary details
 */
export interface IHasMissingBeneficiaryDetailsParams {
  mto?: MTO;
  beneficiaryId?: string;
  beneficiaryDetails?: any;
  requiredFields?: RequiredFieldsResponse;
  country?: string;
  deliveryOption?: string;
  [key: string]: any;
}

/**
 * ============================================================================
 * AML Types
 * ============================================================================
 */

/**
 * Result from AML check
 */
export interface IAMLResult {
  withError: boolean;
  body?: {
    amlStatus?: string;
    amlReferenceId?: string;
    blocked?: boolean;
    [key: string]: any;
  };
  errorCode?: string;
  errorMessage?: string;
  [key: string]: any;
}

/**
 * ============================================================================
 * OTP & Promo Code Types
 * ============================================================================
 */

/**
 * Result from OTP mapping
 */
export interface IOTPMappingResult {
  withError?: boolean;
  OTP_Details?: any;
  validateResponse?: any;
  headers?: Record<string, string>;
  body?: {
    otpRequired?: boolean;
    otpToken?: string;
    [key: string]: any;
  };
  errorCode?: string;
  [key: string]: any;
}

/**
 * Promo code data
 */
export interface IPromoCodeData {
  code?: string;
  discount?: number;
  discountPercentage?: number;
  validFrom?: string;
  validTo?: string;
  [key: string]: any;
}

/**
 * ============================================================================
 * Transaction Details Types
 * ============================================================================
 */

/**
 * Transaction details for tracking and history
 */
export interface ITransactionDetails {
  transactionId?: string;
  transactionReference?: string;
  mtoReference?: string;
  beneficiaryId?: string;
  sourceAmount?: number;
  sourceCurrency?: string;
  destAmount?: number;
  destCurrency?: string;
  deliveryOption?: string;
  status?: string;
  mto?: MTO;
  timestamp?: string;
  [key: string]: any;
}

/**
 * ============================================================================
 * MTO-Specific Response Types
 * ============================================================================
 */

/**
 * H2H price estimate response
 */
export interface IH2HEstimateResponse extends IMTOResponse {
  body?: {
    exchangeRate?: number;
    fees?: number;
    destAmount?: number;
    [key: string]: any;
  };
}

/**
 * H2H validation response
 */
export interface IH2HValidateResponse extends IMTOResponse {
  token?: string;
  body?: {
    validationToken?: string;
    [key: string]: any;
  };
}

/**
 * H2H execution response
 */
export interface IH2HExecuteResponse extends IMTOResponse {
  body?: ITransactionResultData;
}

/**
 * TransFast price estimate response
 */
export interface ITransFastEstimateResponse extends IMTOResponse {
  body?: {
    exchangeRate?: number;
    fees?: number;
    destAmount?: number;
    [key: string]: any;
  };
}

/**
 * TransFast validation response
 */
export interface ITransFastValidateResponse extends IMTOResponse {
  body?: {
    validationToken?: string;
    [key: string]: any;
  };
}

/**
 * TransFast execution response
 */
export interface ITransFastExecuteResponse extends IMTOResponse {
  body?: ITransactionResultData;
}

/**
 * MoneyGram response
 */
export interface IMoneyGramDetailsResponse extends IBeneficiaryDetailsResponse {
  deliveryOption?: string;
  agentId?: string;
  dynamicFields?: Record<string, any>[];
}

/**
 * MoneyGram validation response body
 */
export interface IMoneyGramValidateResponse extends IMTOResponse {
  body?: {
    mgiTransactionSessionID?: string;
    amlId?: string;
    token?: string;
    executeBody?: Record<string, unknown>;
    feeInfo?: {
      validReceiveAmount?: number;
      validReceiveCurrency?: string;
      totalVatAmount?: number;
      totalAmountToCollect?: number;
      totalDiscountAmount?: number;
      totalReceiveAmountIncludeFees?: number;
      sendAmounts?: {
        sendAmount?: number;
        totalSendFees?: number;
        totalAmountToCollect?: number;
        totalDiscountAmount?: number;
      };
      receiveAmounts?: {
        totalReceiveAmount?: number;
        payoutCurrency?: string;
      };
    };
    OTP_Details?: {
      purpose?: string;
      params?: Record<string, string>;
    };
    [key: string]: any;
  };
}

/**
 * Parameters for MoneyGram receive agent ID request
 */
export interface IMoneyGramReceiveAgentIdParams {
  receiveCountry?: string;
  receiveCurrency?: string;
  deliveryOption?: string;
  countryIso3Code?: string;
  currencyIso3Code?: string;
  deliveryOptionCode?: string;
  [key: string]: any;
}

/**
 * MoneyGram agent ID response
 */
export interface IMoneyGramAgentIdResponse extends IMTOResponse {
  body?: {
    defaultAgentId?: string;
    agentId?: string;
    agentName?: string;
    [key: string]: any;
  };
  defaultAgentId?: string;
  agentId?: string;
  agentName?: string;
}

/**
 * Ria price estimate response
 */
export interface IRiaEstimateResponse extends IMTOResponse {
  body?: {
    exchangeRate?: number;
    fees?: number;
    destAmount?: number;
    [key: string]: any;
  };
}

/**
 * Ria validation response
 */
export interface IRiaValidateResponse extends IMTOResponse {
  body?: {
    validationToken?: string;
    vCashAmount?: number;
    [key: string]: any;
  };
}

/**
 * Ria execution response
 */
export interface IRiaExecuteResponse extends IMTOResponse {
  body?: ITransactionResultData;
}

/**
 * ============================================================================
 * Transfer Orchestration Types (UI Layer)
 * ============================================================================
 */

/**
 * Request for price estimation
 */
export interface IPriceEstimateRequest {
  mtoId: string;
  amount: number;
  fromSAR?: boolean;
  walletNumber?: string;
  beneficiaryDetails: IBeneficiaryDetailsResponse;
}

/**
 * Response from price estimation
 */
export interface IPriceEstimateResponse {
  success: boolean;
  errorCode?: string;
  errorMessage?: string;
  data?: {
    exchangeRate: number;
    fee?: number;
    vat?: number;
    sendAmount?: number;
    sendAmountIncludeFeesAndVat?: number;
    receiveAmount?: number;
    receiveAmountIncludeFeesAndVat?: number;
  };
}

/**
 * Transfer request parameters
 */
export interface ITransferRequest {
  mtoId: string;
  amount: number;
  fromSAR?: boolean;
  beneficiaryId?: string;
  beneficiaryDetails: IBeneficiaryDetailsResponse;
  purposeOfTransfer?: string;
  sendAmount?: number;
  sendAmountIncludeFeesAndVat?: number;
  receiveAmount?: number;
  receiveAmountIncludeFeesAndVat?: number;
  includeFeesAndVatOnSender?: boolean;
  sourceWalletNumber?: string;
  sourceConsumerId?: string;
  senderOccupation?: string;
  promoCode?: string;
  referralCode?: string;
  isGlobalWallet?: boolean;
  amlExtraData?: Record<string, unknown>;
  vCashAmount?: number;
  [key: string]: any;
}

/**
 * Result from transfer validation
 */
export interface ITransferValidationResult {
  success: boolean;
  errorCode?: string;
  errorMessage?: string;
  error?: string;
  amlTransactionCheckId?: string;
  xAmlSecurityToken?: string;
  validateResponse?: any;
  OTP_Details?: any;
  mappedOTPDetails?: any;
  requiresFeeChangeModal?: boolean;
  requiresDOB?: boolean;
  mappedExecuteData?: any;
  mappedDeliveryOption?: any;
  mappedValidateResponse?: any;
  mappedHeaders?: Record<string, string>;
}

/**
 * Result from transfer execution
 */
export interface ITransferExecutionResult {
  success: boolean;
  errorCode?: string;
  errorMessage?: string;
  error?: string;
  resultData?: ITransactionResultData;
}
