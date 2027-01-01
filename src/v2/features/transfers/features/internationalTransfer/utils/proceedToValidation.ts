/**
 * Shared utility for proceeding to validation after completing a step
 *
 * This function handles the common pre-validation checks:
 * 1. Validates required context values (MTO, beneficiary, purpose)
 * 2. Checks insufficient balance
 * 3. Checks for Western Union declaration (if needed)
 * 4. Calls performValidation if all checks pass
 *
 * Used by:
 * - PurposeOfTransfer screen (after selecting purpose and checking missing details)
 * - MissingBeneficiaryDetails screen (after updating beneficiary details)
 * - DeclarationModal (after confirming WU declaration)
 * - Any future screens that need to proceed to validation
 */

import { mtoFactory } from 'src/v2/features/transfers/business/factories';
import { IInternationalTransferContext, InternationalTransferScreenNames, TransferJourneyMode } from '../types';
import { IBeneficiaryDetailsResponse } from 'src/v2/features/transfers/business/types';
import {
  calculateDebitAmountForBalanceCheck,
  checkInsufficientBalance,
} from './amountCalculations';
import { isHighRiskCountry } from '../../../utils/highRiskCountry';

export interface IProceedToValidationParams {
  context: IInternationalTransferContext;
  userAvailableBalance: number;
  performValidation: (
    overrideBeneficiaryId?: string,
    options?: {
      skipMissingDetailsCheck?: boolean;
      overrideBeneficiaryDetails?: IBeneficiaryDetailsResponse;
    },
    amlExtraData?: Record<string, unknown>,
  ) => Promise<void>;
  overrideBeneficiaryId?: string;
  skipMissingDetailsCheck?: boolean; // If true, skips missing details check (already done)
  skipWUDeclarationCheck?: boolean; // If true, skips WU declaration check (already confirmed)
  overrideBeneficiaryDetails?: IBeneficiaryDetailsResponse; // If provided, use this instead of reading from context
  amlExtraData?: Record<string, unknown>;
}

/**
 * Proceed to validation flow
 *
 * This function handles the common checks before validation:
 * 1. Insufficient balance check
 * 2. Western Union declaration check
 * 3. Calls performValidation if all checks pass
 *
 * @param params - Parameters for proceeding to validation
 * @returns Promise that resolves when validation is complete or checks prevent it
 */
export async function proceedToValidation(
  params: IProceedToValidationParams
): Promise<void> {
  const {
    context,
    userAvailableBalance,
    performValidation,
    overrideBeneficiaryId,
    skipWUDeclarationCheck = false,
    overrideBeneficiaryDetails,
    amlExtraData
  } = params;

  const selectedMtoId = context?.states?.selectedMtoId;
  // Use override beneficiary details if provided (avoids React state timing issues),
  // otherwise fall back to context
  const beneficiaryDetails =
    overrideBeneficiaryDetails || context?.states?.beneficiaryDetails;
  const purposeOfTransfer = context?.states?.purposeOfTransfer;

  const country = beneficiaryDetails?.countryCode;
  // Validate required context values
  if (!beneficiaryDetails || !selectedMtoId || !purposeOfTransfer) {
    return;
  }

  // 1. Insufficient balance check
  const fromSARState = context?.states?.fromSAR ?? true;
  const includeFeesAndVatOnSenderState =
    context?.states?.includeFeesAndVatOnSender ?? false;
  const debitAmount = calculateDebitAmountForBalanceCheck(
    fromSARState,
    includeFeesAndVatOnSenderState,
    context?.states?.sendAmount,
    context?.states?.sendAmountIncludeFeesAndVat
  );

  // Backend settles the balance when vCash is applied
  const isVCashApplied = context?.states?.vCashAmount !== undefined;

  if (
    !isVCashApplied &&
    checkInsufficientBalance(debitAmount, userAvailableBalance || 0)
  ) {
    context?.openRemainingBalanceModal?.();
    return;
  }

  // High-risk countries need due-diligence answers before the AML check
  if (
    isHighRiskCountry(country) && !params.amlExtraData && !skipWUDeclarationCheck
  ) {
    context?.goToScreen?.(InternationalTransferScreenNames.HIGH_RISK_COUNTRY);
    return;
  }

  // 2. For Western Union, show declaration modal first (unless already confirmed)
  // Use business layer to check if MTO is Western Union
  const isGlobalWalletMode =
    context?.states?.journeyMode === TransferJourneyMode.GLOBAL_WALLET;

  if (
    !skipWUDeclarationCheck &&
    !isGlobalWalletMode &&
    mtoFactory.isWesternUnionMTO(selectedMtoId)
  ) {
    setTimeout(() => {
      context?.openWUDeclaration?.();
    }, 300);
    return;
  }

  // 3. For other MTOs (or WU after confirmation), perform validation directly
  await performValidation(
    overrideBeneficiaryId,
    {
      skipMissingDetailsCheck: params.skipMissingDetailsCheck,
      overrideBeneficiaryDetails,
    },
    amlExtraData ?? context.states?.amlExtraData
  );
}
