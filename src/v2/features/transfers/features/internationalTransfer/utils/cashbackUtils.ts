/**
 * Cashback Component Utilities
 *
 * Utility functions for cashback component using business layer
 */

import {mtoFactory} from 'src/v2/features/transfers/business';
import {
  TransferOption,
  getTransferOptionConstant,
} from 'src/v2/features/transfers/business/constants';
import {Util} from 'urpay/utils';
import languageUtil from 'src/util/languageUtil';

/**
 * Map transaction request type string to MTO adapter
 * Uses business layer to get the correct adapter
 */
export function getMTOAdapterFromTransactionType(
  transactionType: string
): ReturnType<typeof mtoFactory.getAdapter> | null {
  try {
    // Map transaction request types to TransferOption enum (business layer)
    const transactionTypeToTransferOption: Record<string, TransferOption> = {
      PAY_MONEY_GRAM: TransferOption.MONEYGRAM,
      TRANSFAST_TRANSFER: TransferOption.TRANSFAST,
      H2H_CASH: TransferOption.H2H,
      H2H_ACCOUNT_DEPOSIT: TransferOption.H2H,
      WU_CASH_TRANSFER: TransferOption.WU,
      WU_ACCOUNT_DEPOSIT: TransferOption.WU,
      WU_WALLET_TRANSFER: TransferOption.WU,
    };

    const transferOption = transactionTypeToTransferOption[transactionType];
    if (!transferOption) {
      return null;
    }

    // Get MTO ID from business layer constant
    const mtoId = getTransferOptionConstant(transferOption);
    return mtoFactory.getAdapter(mtoId);
  } catch {
    return null;
  }
}

/**
 * Format MTO names from transaction types using business layer
 * Groups transaction types by MTO and returns formatted names
 */
export function formatMtoNamesFromTransactionTypes(
  transactionTypes: string[],
  t: (key: string) => string
): string {
  // Ensure transactionTypes is an array
  const types = Array.isArray(transactionTypes) ? transactionTypes : [];

  // Group transaction types by MTO adapter
  const mtoMap = new Map<string, string>();

  types
    .filter((tr) => tr && typeof tr === 'string' && tr.length > 1)
    .forEach((transactionType) => {
      const adapter = getMTOAdapterFromTransactionType(transactionType.trim());
      if (adapter) {
        const mtoName = adapter.getMTOName?.() || adapter.getNormalizedId();
        // Use translation key if it's a translation key, otherwise use the name directly
        const displayName = mtoName.includes('.') ? t(mtoName) : mtoName;

        // Use normalized ID as key to group by MTO
        const normalizedId = adapter.getNormalizedId();
        if (!mtoMap.has(normalizedId)) {
          mtoMap.set(normalizedId, displayName);
        }
      }
    });

  const uniqueMtos = Array.from(mtoMap.values()).filter(Boolean);

  if (uniqueMtos.length === 0) return '';
  if (uniqueMtos.length === 1) return uniqueMtos[0];
  if (uniqueMtos.length === 2) {
    return `${uniqueMtos[0]} ${languageUtil.isRTL() ? 'أو' : 'or'} ${uniqueMtos[1]}`;
  }
  // More than 2: join with commas and "or" before last
  const last = uniqueMtos.pop();
  return `${uniqueMtos.join(', ')} ${languageUtil.isRTL() ? 'أو' : 'or'} ${last}`;
}

/**
 * Get all transaction request types for cashback API
 * Returns the transaction request type strings used by the API
 */
export function getAllTransactionRequestTypesForCashback(): string {
  // Use Util.Constants directly as the API expects these exact strings
  const transactionTypes = [
    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
    Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER,
    Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH,
    Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT,
    Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER,
    Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT,
    Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER,
  ].filter(Boolean);

  return transactionTypes.join('|');
}

/**
 * Get transaction request types for a specific MTO
 * Maps normalized MTO to the correct transaction request type(s)
 */
export function getTransactionRequestTypesForMto(mto: string): string {
  // Map MTO constants to their transaction request types
  const mtoToTransactionTypes: Record<string, string[]> = {
    [Util.Constants.TRANSFER_OPTIONS.MONEYGRAM]: [
      Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
    ],
    [Util.Constants.TRANSFER_OPTIONS.TRANSFAST]: [
      Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER,
    ],
    [Util.Constants.TRANSFER_OPTIONS.H2H]: [
      Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH,
      Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT,
    ],
    [Util.Constants.TRANSFER_OPTIONS.WU]: [
      Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER,
      Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT,
      Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER,
    ],
  };

  const transactionTypes = mtoToTransactionTypes[mto];

  // If no mapping found, return the MTO itself (for backward compatibility)
  return transactionTypes ? transactionTypes.join('|') : mto;
}
