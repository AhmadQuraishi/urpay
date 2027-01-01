/**
 * Shared hook for transfer validation logic
 * Used by PurposeOfTransfer, MissingBeneficiaryDetails, and DeclarationModal
 */

import {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  getUserAvailableBalance,
  getUserConsumerId,
  getUserOccupation,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import API from 'urpay/api';
import {IInternationalTransferContext} from '../types';
import {validateTransfer} from '../utils/transferOrchestration';
import {mapValidationToContextValues} from '../utils/transferUtils';
import {handleValidationError, handleApiError} from '../utils/errorHandler';
import {
  InternationalTransferScreenNames,
  TransferJourneyMode,
} from '../types';
import {IBeneficiaryDetailsResponse} from 'src/v2/features/transfers/business/types';

export interface IUseTransferValidationProps {
  context: IInternationalTransferContext;
}

export const useTransferValidation = ({
  context,
}: IUseTransferValidationProps) => {
  const dispatch = useDispatch();
  const userAvailableBalance = useSelector(getUserAvailableBalance);
  const userWallets = useSelector(getUserWallets);
  const userConsumerId = useSelector(getUserConsumerId);
  const userOccupation = useSelector(getUserOccupation);
  const [isValidating, setIsValidating] = useState(false);

  // Perform validation after WU declaration is confirmed (legacy parity: allow override ID)
  const performValidation = useCallback(
    async (
      overrideBeneficiaryId?: string,
      options?: {
        skipMissingDetailsCheck?: boolean;
        overrideBeneficiaryDetails?: IBeneficiaryDetailsResponse;
      },
      amlExtraData?: Record<string, unknown>
    ) => {
      if (isValidating) return;

      const selectedMtoId = context?.states?.selectedMtoId;
      // Use override when provided (avoids React state timing issues after context.setValues)
      let beneficiaryDetails =
        options?.overrideBeneficiaryDetails ??
        context?.states?.beneficiaryDetails;
      const purposeOfTransfer = context?.states?.purposeOfTransfer;

      if (!beneficiaryDetails || !selectedMtoId || !purposeOfTransfer) {
        return;
      }

      // Use override beneficiary ID if provided (from auto-update), else context
      const beneficiaryIdToUse =
        overrideBeneficiaryId || beneficiaryDetails?.beneficiaryId;
      if (!beneficiaryIdToUse || beneficiaryIdToUse.trim() === '') {
        return;
      }

      // If override ID differs, mirror it into local object to keep payload consistent
      if (
        overrideBeneficiaryId &&
        overrideBeneficiaryId !== beneficiaryDetails?.beneficiaryId
      ) {
        beneficiaryDetails = {
          ...beneficiaryDetails,
          beneficiaryId: overrideBeneficiaryId,
        };
      }

      setIsValidating(true);
      context?.setLoading(true);

      try {
        // Use transfer orchestration for validation (handles AML + MTO validation)
        const validationResult = await validateTransfer(
          {
            mtoId: selectedMtoId,
            beneficiaryId: beneficiaryIdToUse,
            beneficiaryDetails: beneficiaryDetails || {},
            amount: parseFloat(
              String(context?.states?.sendAmountIncludeFeesAndVat || 0)
            ),
            includeFeesAndVatOnSender:
              context?.states?.includeFeesAndVatOnSender ?? false,
            fromSAR: context?.states?.fromSAR ?? true,
            purposeOfTransfer: purposeOfTransfer,
            sendAmount: context?.states?.sendAmount,
            sendAmountIncludeFeesAndVat:
              context?.states?.sendAmountIncludeFeesAndVat,
            receiveAmount: context?.states?.receiveAmount,
            receiveAmountIncludeFeesAndVat:
              context?.states?.receiveAmountIncludeFeesAndVat,
            sourceWalletNumber: String(userWallets?.[0]?.id || ''),
            sourceConsumerId: String(userConsumerId || ''),
            senderOccupation: userOccupation,
            userAvailableBalance: userAvailableBalance || 0,
            isGlobalWallet:
              context?.states?.journeyMode ===
              TransferJourneyMode.GLOBAL_WALLET,
            amlExtraData,
            vCashAmount: context?.states?.vCashAmount,
          },
          options
        );

        if (!validationResult.success) {
          // Use unified error handler
          handleValidationError(dispatch, validationResult, context as any);
          setIsValidating(false);
          context?.setLoading(false);
          return;
        }

        // Use business layer to map validation result to context values
        const mappedResult = mapValidationToContextValues(
          validationResult,
          selectedMtoId
        );

        // Set headers if available (MoneyGram signature)
        if (mappedResult.headers) {
          API.setHeaderData(mappedResult.headers);
        }

        context?.setValues?.(mappedResult.contextValues);

        // After successful validation, go to confirmation screen
        context?.goToScreen?.(
          InternationalTransferScreenNames.CONFIRMATION,
          {screenNameSuffix: selectedMtoId}
        );
      } catch (e: unknown) {
        // Use unified error handler
        handleApiError(dispatch, e, {
          openRemainingBalanceModal: context?.openRemainingBalanceModal,
        });
      } finally {
        setIsValidating(false);
        context?.setLoading(false);
      }
    },
    [
      context,
      userWallets,
      userConsumerId,
      userOccupation,
      isValidating,
      dispatch,
      userAvailableBalance,
    ]
  );

  return {
    performValidation,
    isValidating,
  };
};
