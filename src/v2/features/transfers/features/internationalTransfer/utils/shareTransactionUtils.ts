/**
 * Shared utilities for share transaction hooks
 */

import moment from 'moment/moment';
import { Util } from 'src/util';
import languageUtil from 'src/util/languageUtil';
import { getAndSplitBankName } from 'src/container/transfer/utils';
import { ITransactionDetails } from 'src/v2/features/transfers/business/types';
import {
  TransferOption,
  getTransferOptionConstant,
} from 'src/v2/features/transfers/business/constants';
import { mtoFactory } from 'src/v2/features/transfers/business/factories';
moment.locale(languageUtil.getLang());
/**
 * Format transaction date for display
 */
export const formatTransactionDate = (
  dateStr?: string,
  isMusaned = false
): string => {
  if (!dateStr) return '';

  if (moment(dateStr)?.isValid()) {
    return isMusaned
      ? moment(dateStr).format('MMM DD YYYY  HH:mm A')
      : moment(dateStr).format('D MMM, YYYY');
  }

  const differentFormat = moment(dateStr, 'MMM DD YYYY  HH:mm A');
  if (differentFormat.isValid()) {
    return differentFormat.format('D MMM, YYYY');
  }

  return '';
};

/**
 * Format transaction date with time for image sharing
 */
export const formatTransactionDateTime = (dateStr?: string): string => {
  if (!dateStr) return '';

  if (moment(dateStr)?.isValid()) {
    return moment(dateStr).format('D MMM, YYYY - hh:mm A');
  }

  const differentFormat = moment(dateStr, 'MMM DD YYYY  hh:mm A');
  if (differentFormat.isValid()) {
    return differentFormat.format('D MMM, YYYY - hh:mm A');
  }

  return '';
};

/**
 * Check if transaction is Musaned (Worker Salary Transfer)
 */
export const isMusanedTransaction = (
  transactionDetails: ITransactionDetails
): boolean => {
  return (
    transactionDetails?.transactionRequestTypeValue ===
    Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER
  );
};

/**
 * Get MTO constant from transaction details
 */
export const getMTOFromTransaction = (
  transactionDetails: ITransactionDetails
): string | undefined => {
  return (
    transactionDetails?.MTO ||
    transactionDetails?.transferOption ||
    transactionDetails?.transactionRequestTypeValue
  );
};

/**
 * Check if MTO matches a specific transfer option using business module
 */
export const isMTO = (
  transactionDetails: ITransactionDetails,
  transferOption: TransferOption
): boolean => {
  const mtoId = getMTOFromTransaction(transactionDetails);
  if (!mtoId) return false;

  try {
    const adapter = mtoFactory.getAdapter(mtoId);
    const expectedConstant = getTransferOptionConstant(transferOption);
    return adapter.getNormalizedId() === expectedConstant;
  } catch {
    // Fallback to string comparison if adapter not found
    const expectedConstant = getTransferOptionConstant(transferOption);
    return (
      mtoId === expectedConstant ||
      mtoId === 'Moneygram' ||
      mtoId.toLowerCase() === expectedConstant.toLowerCase()
    );
  }
};

/**
 * Check if transaction is MoneyGram
 */
export const isMoneyGram = (
  transactionDetails: ITransactionDetails
): boolean => {
  return isMTO(transactionDetails, TransferOption.MONEYGRAM);
};

/**
 * Format amount with currency
 */
export const formatAmountWithCurrency = (
  amount: number | undefined,
  currency: string | undefined
): string => {
  const formattedAmount = Util.Functions.MoneyFormat(Number(amount || 0));
  return `${formattedAmount} ${currency || ''}`.trim();
};

/**
 * Format amount as string with currency (simple format)
 */
export const formatAmountString = (
  amount: number | undefined,
  currency: string | undefined
): string => {
  return `${String(amount || 0)} ${currency || ''}`.trim();
};

/**
 * Get bank name, handling split format
 */
export const getFormattedBankName = (bankName?: string): string | undefined => {
  if (!bankName) return undefined;
  return bankName.includes('-') ? getAndSplitBankName(bankName) : bankName;
};

/**
 * Get delivery option label
 */
export const getDeliveryOptionLabel = (
  transactionDetails: ITransactionDetails,
  t: (key: string) => string,
  mtoName?: string
): string => {
  const deliveryOption = transactionDetails?.deliveryOption;
  if (!deliveryOption) return '';

  // MoneyGram uses special formatting
  if (isMoneyGram(transactionDetails)) {
    return Util.Functions.GetDeliveryOptionLabelValue(
      transactionDetails?.receivedCountryISO,
      deliveryOption,
      mtoName || 'MoneyGram'
    );
  }

  return t(`beneficiaries.${deliveryOption}`);
};

/**
 * Build common interpolation parameters
 */
export const buildCommonInterpolationParams = (
  transactionDetails: ITransactionDetails,
  firstNameConsumer: string | undefined,
  userConsumerName: string | undefined,
  dateTimeFixed: string,
  t: (key: string) => string,
  isGlobalWalletMode = false
): Record<string, string> => {
  const params: Record<string, string> = {
    name: languageUtil.translate(firstNameConsumer),
    sender: languageUtil.translate(userConsumerName),
    date: dateTimeFixed,
    reference: transactionDetails?.referenceNumber || '',
    beneficiaryName: transactionDetails?.receiver || '',
    status: transactionDetails?.status || '',
  };

  if (isGlobalWalletMode) {
    params.service = t('neopGlobalWallet.Dets.Label1');
  } else if (transactionDetails?.service) {
    params.service = transactionDetails.service;
  }

  return params;
};

