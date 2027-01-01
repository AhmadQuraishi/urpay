/**
 * Amount Calculation Utilities
 *
 * UI layer utilities for amount calculations and display formatting.
 * Used by hooks and controllers for display purposes.
 */

import type {
  IAmountCalculationParams,
  IAmountCalculationResult,
} from '../types';

/**
 * Calculate sender debit amount (what will be debited from sender)
 */
function calculateSenderDebitAmount(
  fromSAR: boolean,
  includeFeesAndVatOnSender: boolean,
  sendAmount: number,
  sendAmountIncludeFeesAndVat: number
): number | undefined {
  return includeFeesAndVatOnSender ? sendAmountIncludeFeesAndVat : sendAmount;
}

/**
 * Calculate receiver amount and currency
 */
function calculateReceiverAmount(
  fromSAR: boolean,
  includeFeesAndVatOnSender: boolean,
  receiveAmount?: number,
  receiveAmountIncludeFeesAndVat?: number,
  receiverCurrency?: string
): {amount: number; currency: string} | undefined {
  // includeFeesAndVatOnSender = true: Receiver gets receiveAmount (fees deducted from sender)
  // includeFeesAndVatOnSender = false: Receiver gets receiveAmountIncludeFeesAndVat (fees included in receiver amount)
  const value = includeFeesAndVatOnSender
    ? receiveAmount
    : receiveAmountIncludeFeesAndVat;

  if (value != null && receiverCurrency) {
    return {amount: value, currency: receiverCurrency};
  }
  return undefined;
}

/**
 * Calculate all amount-related values for UI display
 * This is UI-specific logic for displaying amounts in the interface
 */
export function calculateAmounts(
  params: IAmountCalculationParams,
  enteredAmount?: string,
  hasMTO?: boolean
): IAmountCalculationResult {
  const {
    fromSAR,
    includeFeesAndVatOnSender,
    sendAmount,
    sendAmountIncludeFeesAndVat,
    receiveAmount,
    receiveAmountIncludeFeesAndVat,
    receiverCurrency,
  } = params;

  const senderDebitAmount = calculateSenderDebitAmount(
    fromSAR,
    includeFeesAndVatOnSender,
    sendAmount ?? 0,
    sendAmountIncludeFeesAndVat ?? 0
  );

  const receiverAmountAndCurrency = calculateReceiverAmount(
    fromSAR,
    includeFeesAndVatOnSender,
    receiveAmount,
    receiveAmountIncludeFeesAndVat,
    receiverCurrency
  );

  // Determine SAR amount to display (UI concern)
  let sarDisplayAmount: string | undefined;
  if (fromSAR) {
    // When fromSAR=true: show calculated amount if MTO selected, otherwise entered value
    sarDisplayAmount = hasMTO ? String(senderDebitAmount || '') : enteredAmount;
  } else {
    // When fromSAR=false: show calculated amount if available, otherwise undefined (empty)
    sarDisplayAmount = hasMTO ? String(senderDebitAmount || '') : undefined;
  }

  // Determine receiver amount to display (UI concern)
  let receiverDisplayAmount: string | undefined;
  if (receiverAmountAndCurrency) {
    receiverDisplayAmount = String(receiverAmountAndCurrency.amount);
  } else {
    // If no calculated amount, show entered amount only when fromSAR=false
    receiverDisplayAmount = fromSAR ? undefined : enteredAmount;
  }

  return {
    senderDebitAmount,
    receiverAmount: receiverAmountAndCurrency?.amount,
    receiverCurrency: receiverAmountAndCurrency?.currency,
    sarDisplayAmount,
    receiverDisplayAmount,
  };
}

/**
 * Validate if amount is valid for price estimation
 */
export function isValidAmount(
  amount: string | number | null | undefined
): boolean {
  if (amount == null) return false;

  const amountStr = String(amount).trim();
  if (amountStr === '' || amountStr === '0') return false;

  const amountNum = Number(amountStr);
  return amountNum > 0 && !isNaN(amountNum);
}

/**
 * Normalize amount to string for API calls
 */
export function normalizeAmount(
  amount: string | number | null | undefined
): string {
  if (amount == null) return '';
  return String(amount).trim();
}

/**
 * Calculate debit amount for balance check
 * Used by both business validation and UI hooks
 */
export function calculateDebitAmountForBalanceCheck(
  fromSAR: boolean,
  includeFeesAndVatOnSender: boolean,
  sendAmount?: number,
  sendAmountIncludeFeesAndVat?: number
): number {
  if (includeFeesAndVatOnSender) {
    return Number(sendAmountIncludeFeesAndVat || 0);
  } else {
    return Number(sendAmount || 0);
  }
}

/**
 * Check if balance is sufficient
 * Used by both business validation and UI hooks
 */
export function checkInsufficientBalance(
  debitAmount: number,
  availableBalance: number
): boolean {
  return Number(debitAmount) > Number(availableBalance || 0);
}
