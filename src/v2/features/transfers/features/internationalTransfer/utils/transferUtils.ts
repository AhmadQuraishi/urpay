/**
 * Transfer Utility Functions (UI Layer)
 *
 * UI-related logic for transfers: data extraction, formatting, mapping, etc.
 * All UI formatting and context mapping logic is here.
 */

import moment from 'moment';
import {
  IBeneficiaryDetailsResponse,
  ITransferValidationResult,
  MTO,
  MTO_SERVICE_PROVIDERS,
} from 'src/v2/features/transfers/business/types';
import type {
  IValidationContextValues,
  IValidationContextMapperResult,
  IOTPDetails,
  IResultData,
} from '../types';
import {Util} from 'urpay/utils';
import languageUtil from 'src/util/languageUtil';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';
import {
  DeliveryOption,
  getDeliveryOptionConstant,
  TransferOption,
  getTransferOptionConstant,
} from 'src/v2/features/transfers/business/constants';
import i18n from 'src/i18next/i18n';

// ============================================
// PURPOSE FILTERING & BENEFICIARY DATA EXTRACTION
// ============================================
// These helpers were removed — use mtoFactory.getAdapter(...) directly:
// - getBankName() -> adapter.getBankName(...)
// - getAccountNumber() -> adapter.getAccountNumber(...)

// ============================================
// TRANSACTION DETAILS
// ============================================

/**
 * Build receiver name from beneficiary details (UI layer)
 */
export function buildReceiverName(
  beneficiaryDetails: IBeneficiaryDetailsResponse
): string {
  if (beneficiaryDetails?.accountHolderName) {
    return String(beneficiaryDetails.accountHolderName);
  }
  if (beneficiaryDetails?.fullName) {
    return String(beneficiaryDetails.fullName);
  }
  const nameParts = [
    beneficiaryDetails?.firstName,
    beneficiaryDetails?.middleName,
    beneficiaryDetails?.lastName,
  ].filter(Boolean) as string[];
  return nameParts.join(' ') || '';
}

// buildTransactionDetails has been moved to adapters
// UI layer should call adapter.buildTransactionDetails() directly via mtoFactory.getAdapter()

// ============================================
// OTP DATA
// ============================================

/**
 * Prepare OTP data with DATE_TIME (UI layer)
 */
export function prepareOTPData(
  otpDetails?: IOTPDetails
): {purpose: string; params: Record<string, string | number>} | undefined {
  if (!otpDetails || !otpDetails.purpose) {
    return undefined;
  }

  const dateFormat = moment(new Date())
    .format('YYYY-MM-DD hh:mm:ss')
    .toString();

  return {
    purpose: otpDetails.purpose,
    params: {
      ...otpDetails.params,
      DATE_TIME: dateFormat,
    },
  };
}

// ============================================
// PROMO CODE CONTEXT MAPPING
// ============================================
// mapPromoCodeContextValues has been moved to adapters
// UI layer should call adapter.mapPromoCodeContextValues() directly via mtoFactory.getAdapter()

// ============================================
// VALIDATION CONTEXT MAPPING
// ============================================

/**
 * Map validation result to context values (UI layer)
 */
export function mapValidationToContextValues(
  validationResult: ITransferValidationResult,
  mtoId: string
): IValidationContextMapperResult {
  if (!validationResult.success) {
    return {
      contextValues: {
        errorCode: validationResult.errorCode || null,
        showFeeChangeModal: validationResult.requiresFeeChangeModal || false,
      },
    };
  }

  const contextValues: IValidationContextValues = {
    xAmlSecurityToken: validationResult.xAmlSecurityToken,
    amlTransactionCheckId: validationResult.amlTransactionCheckId,
    validateResponse:
      validationResult.mappedValidateResponse ||
      validationResult.validateResponse,
    errorCode: null,
    showFeeChangeModal: false,
  };

  // Use mapped OTP_Details from business layer
  if (validationResult.mappedOTPDetails) {
    contextValues.OTP_Details = validationResult.mappedOTPDetails;
  } else if (validationResult.OTP_Details) {
    contextValues.OTP_Details = validationResult.OTP_Details;
  }

  // Set executeData if available (TransFast)
  if (validationResult.mappedExecuteData) {
    contextValues.executeData = validationResult.mappedExecuteData;
  }

  // Set deliveryOption if available (Western Union)
  if (validationResult.mappedDeliveryOption) {
    contextValues.deliveryOption = validationResult.mappedDeliveryOption;
  }

  const validateResponse = contextValues.validateResponse;
  if (validateResponse && typeof validateResponse === 'object') {
    const amounts = mtoFactory
      .getAdapter(mtoId)
      .mapConfirmationAmounts(validateResponse as Record<string, any>);

    contextValues.resultData = {
      sendAmt: amounts.transferAmount,
      fees: amounts.fees,
      vat: amounts.vat,
      sendAmtTotal: amounts.totalAmount,
      receivedAmt: amounts.receiveAmount,
      receivedCurrency: amounts.receiveCurrency,
      exchangeRate: amounts.exchangeRate,
    };
  }

  return {
    contextValues,
    headers: validationResult.mappedHeaders,
  };
}

// ============================================
// PDF SHARE DATA
// ============================================

/**
 * PDF Share Data interface
 */
export interface IPdfShareData {
  deliveryOption: string;
  foreignAmount: {
    currency: string;
    value: number;
  };
  paymentReferenceValue: string;
  paymentSourceValue: string;
  receiverCountry: string;
  receiverName: string;
  requestDateTime: string;
  senderCountry: string;
  senderName: string;
  sentAmount: {
    currency: string;
    value: number;
  };
  serviceProvider: string;
  totalAmount: {
    currency: string;
    value: number;
  };
  totalFees: {
    currency: string;
    value: number;
  };
  totalVat: {
    currency: string;
    value: number;
  };
  transactionRequestId: string;
  transactionType: string;
  trxReferenceNumber: string;
  accountNumber?: string;
  /** Only for wallet-international — omit on ordinary international (PDF API). */
  isGlobalWallet?: boolean;
  receiveAmount?: number;
}

/**
 * Build PDF share data for transaction sharing
 * Based on legacy implementation in result.js
 */
export function buildPdfShareData(params: {
  beneficiaryDetails: IBeneficiaryDetailsResponse;
  transferOption: string;
  resultData: IResultData;
  receiverName: string;
  userConsumerName: Record<string, unknown> | undefined;
  // Fallback amounts from context (used when resultData doesn't have values)
  sarAmountIncludeFees?: number;
  foreignAmountIncludeFees?: number;
  fees?: number;
  vat?: number;
  // Additional context values (match legacy implementation)
  deliveryOption?: string;
  paymentReferenceValue?: string;
  paymentSourceValue?: string;
  /** Wallet-international journey only — sets `isGlobalWallet` on PDF payload */
  isGlobalWallet?: boolean;
  receiveAmount?: number;
}): IPdfShareData | undefined {
  const {
    beneficiaryDetails,
    transferOption,
    resultData,
    receiverName,
    userConsumerName,
    sarAmountIncludeFees,
    foreignAmountIncludeFees,
    fees,
    vat,
    deliveryOption,
    paymentReferenceValue,
    paymentSourceValue,
    isGlobalWallet,
    receiveAmount,
  } = params;

  if (!beneficiaryDetails || !transferOption) return undefined;

  const receiverCountryName =
    Util.RemoteConfig.getCountriesList().find(
      (v) => v.code === beneficiaryDetails.countryCode
    )?.name_en ??
    beneficiaryDetails.countryCode ??
    '';

  const senderCountryName =
    Util.RemoteConfig.getCountriesList().find((v) => v.code === 'SAU')
      ?.name_en ?? 'Saudi Arabia';

  // Use resultData values first, fallback to context amounts if resultData is missing/zero
  // Match legacy: use resultData values directly, but provide fallbacks if they're 0 or undefined
  const receivedAmt = receiveAmount ?? 0;
  // sentAmount should use sendAmt (base amount), not sendAmtTotal
  const sendAmt = resultData.sendAmt ?? 0;
  // totalAmount should use sendAmtTotal (amount including fees)
  const sendAmtTotal = resultData.sendAmtTotal ?? sarAmountIncludeFees ?? 0;
  const feesValue = resultData.fees ?? fees ?? 0;
  const vatValue = resultData.vat ?? vat ?? 0;

  // Match legacy: use deliveryOption from context first, fallback to beneficiaryDetails
  const finalDeliveryOption =
    deliveryOption || beneficiaryDetails.deliveryOption || '';

  // Calculate paymentReferenceValue and paymentSourceValue if not provided from context
  // Match legacy logic from useWUValidationHook and other MTO validation hooks
  let calculatedPaymentReferenceValue = paymentReferenceValue || '';
  let calculatedPaymentSourceValue = paymentSourceValue || '';

  if (!paymentReferenceValue || !paymentSourceValue) {
    const normalizedTransferOption = mtoFactory.normalizeMtoId(transferOption);
    const transferOptionEnum = mtoFactory.mapMtoConstantToEnum(
      normalizedTransferOption
    );

    if (transferOptionEnum === MTO.WesternUnion) {
      // Match legacy: useWUValidationHook logic (lines 532-553)
      const isBankDeposit =
        finalDeliveryOption ===
        getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT);
      const isCashPickup =
        finalDeliveryOption ===
          getDeliveryOptionConstant(DeliveryOption.CASH_PICKUP) ||
        finalDeliveryOption ===
          getDeliveryOptionConstant(DeliveryOption.WILL_CALL);

      if (isBankDeposit) {
        calculatedPaymentReferenceValue =
          beneficiaryDetails?.westernUnion?.accountNumber || '';
        calculatedPaymentSourceValue =
          beneficiaryDetails?.westernUnion?.bankName || '';
      } else if (isCashPickup) {
        // Match legacy: use translation key for payout location
        calculatedPaymentReferenceValue =
          i18n.t(
            'general.transactionRequestType.PAYOUTLOCATION_WESTERN_UNION'
          ) || 'Any Western Union payout location';
        calculatedPaymentSourceValue =
          getTransferOptionConstant(TransferOption.WU) || 'WesternUnion';
      } else {
        // WALLET_TRANSFER
        calculatedPaymentReferenceValue =
          beneficiaryDetails?.westernUnion?.walletAccountNumber || '';
        calculatedPaymentSourceValue =
          beneficiaryDetails?.westernUnion?.walletFullName || '';
      }
    } else if (transferOptionEnum === MTO.MoneyGram) {
      // Match legacy: useMGValidationHook logic (lines 953-974)
      const isBankDeposit =
        finalDeliveryOption ===
        getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT);
      const isCashPickup =
        finalDeliveryOption ===
        getDeliveryOptionConstant(DeliveryOption.CASH_PICKUP);

      if (isBankDeposit) {
        calculatedPaymentReferenceValue =
          beneficiaryDetails?.moneyGram?.iban ||
          beneficiaryDetails?.moneyGram?.accountNumber ||
          '';
        // For MoneyGram, we need bank name from dynamic fields or IFSC
        // This is complex, so we'll leave it empty if not in context
        calculatedPaymentSourceValue = '';
      } else if (isCashPickup) {
        calculatedPaymentReferenceValue =
          i18n.t('InTransfer.ToTrans2.Label1') || '';
        calculatedPaymentSourceValue =
          getTransferOptionConstant(TransferOption.MONEYGRAM) || 'MoneyGram';
      } else {
        calculatedPaymentReferenceValue =
          beneficiaryDetails?.moneyGram?.iban ||
          beneficiaryDetails?.moneyGram?.accountNumber ||
          '';
        calculatedPaymentSourceValue = '';
      }
    } else if (transferOptionEnum === MTO.TransFast) {
      // Match legacy: transfastTransfer.js logic (lines 126-148)
      const isBankDeposit =
        finalDeliveryOption ===
        getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT);
      const isCashPickup =
        finalDeliveryOption ===
        getDeliveryOptionConstant(DeliveryOption.CASH_PICKUP);

      if (isBankDeposit) {
        calculatedPaymentReferenceValue =
          beneficiaryDetails?.transfast?.accountNumber || '';
        calculatedPaymentSourceValue =
          beneficiaryDetails?.transfast?.bankName || '';
      } else if (isCashPickup) {
        calculatedPaymentReferenceValue =
          i18n.t('InTransfer.ToTransFast.Label2') || '';
        calculatedPaymentSourceValue =
          getTransferOptionConstant(TransferOption.TRANSFAST) || 'TransFast';
      } else {
        // For other delivery options, use accountNumber or PayingBranchName
        calculatedPaymentReferenceValue =
          beneficiaryDetails?.transfast?.accountNumber || '';
        calculatedPaymentSourceValue =
          beneficiaryDetails?.transfast?.PayingBranchName ||
          beneficiaryDetails?.transfast?.bankName ||
          '';
      }
    } else if (transferOptionEnum === MTO.Ria) {
      // Match legacy: transfer/hooks/index.js:148-156
      const isCashPickup =
        finalDeliveryOption ===
          getDeliveryOptionConstant(DeliveryOption.CASH_PICKUP) ||
        finalDeliveryOption ===
          getDeliveryOptionConstant(DeliveryOption.WILL_CALL);

      if (isCashPickup) {
        calculatedPaymentReferenceValue =
          i18n.t('InTransfer.AnyRiaPayOutL.Label') || 'Any Ria payout location';
        calculatedPaymentSourceValue =
          getTransferOptionConstant(TransferOption.RIA) || 'RIA';
      }
    }
  }

  const basePdfShareData: IPdfShareData = {
    deliveryOption: finalDeliveryOption,
    ...(isGlobalWallet ? {isGlobalWallet: true} : {}),
    foreignAmount: {
      currency: beneficiaryDetails.receiverCurrency || '',
      value: Number(receivedAmt),
    },
    // Use calculated values if context values are not provided
    paymentReferenceValue:
      paymentReferenceValue || calculatedPaymentReferenceValue,
    paymentSourceValue: paymentSourceValue || calculatedPaymentSourceValue,
    receiverCountry: receiverCountryName,
    receiverName: receiverName,
    requestDateTime: new Date().toISOString(),
    senderCountry: senderCountryName,
    senderName: languageUtil.translate(userConsumerName || {}),
    sentAmount: {
      currency: 'SAR',
      value: Number(sendAmt || sendAmtTotal), // Fallback to sendAmtTotal if sendAmt is 0
    },
    serviceProvider:
      MTO_SERVICE_PROVIDERS[mtoFactory.normalizeMtoId(transferOption) as MTO] ||
      transferOption,
    totalAmount: {
      currency: 'SAR',
      value: Number(sendAmtTotal),
    },
    totalFees: {
      currency: 'SAR',
      value: Number(feesValue),
    },
    totalVat: {
      currency: 'SAR',
      value: Number(vatValue),
    },
    transactionRequestId: resultData.urpayReference || '',
    transactionType: 'INTERNATIONAL_TRANSFER',
    trxReferenceNumber: String(resultData.referenceNumber || ''),
  };

  // Add MTO-specific account numbers
  const normalizedTransferOption = mtoFactory.normalizeMtoId(transferOption);
  const transferOptionEnum = mtoFactory.mapMtoConstantToEnum(
    normalizedTransferOption
  );

  let accountNumber = '';

  if (transferOptionEnum === MTO.H2H) {
    accountNumber = beneficiaryDetails.hostToHost?.accountNumber || '';
  } else if (transferOptionEnum === MTO.TransFast) {
    accountNumber = beneficiaryDetails.transfast?.accountNumber || '';
  } else if (transferOptionEnum === MTO.MoneyGram) {
    accountNumber = beneficiaryDetails.moneyGram?.accountNumber || '';
  } else if (transferOptionEnum === MTO.WesternUnion) {
    accountNumber = beneficiaryDetails.westernUnion?.accountNumber || '';
  }

  if (accountNumber) {
    return {
      ...basePdfShareData,
      accountNumber,
    };
  }

  return basePdfShareData;
}
