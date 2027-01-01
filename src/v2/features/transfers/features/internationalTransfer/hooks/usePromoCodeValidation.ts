/**
 * Hook for promo code validation
 */

import {useCallback, useState} from 'react';
import {useSelector} from 'react-redux';
import {
  getUserConsumerId,
  getUserOccupation,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import API from 'urpay/api';
import {useReferralCode} from 'src/container/rewards/hooks/useReferralCode';
import {isReferralCode} from 'src/v2/features/transfers/business/utils/isReferralCode';
import {validatePromoCode as validatePromoCodeTransfer} from '../utils/transferOrchestration';
import {mapPromoCodeContextValues} from '../utils/promoCodeContextMapper';
import {IInternationalTransferContext, TransferJourneyMode} from '../types';

interface UsePromoCodeValidationProps {
  context: IInternationalTransferContext;
}

export const usePromoCodeValidation = ({
  context,
}: UsePromoCodeValidationProps) => {
  const userWallets = useSelector(getUserWallets);
  const userConsumerId = useSelector(getUserConsumerId);
  const userOccupation = useSelector(getUserOccupation);
  const {referralCode} = useReferralCode();

  const [checkingPromoCode, setCheckingPromoCode] = useState(false);

  const validatePromoCode = useCallback(
    async (code: string) => {
      setCheckingPromoCode(true);
      const isRefCode = isReferralCode(code);

      if (isRefCode && code.trim() === referralCode?.trim()) {
        setCheckingPromoCode(false);
        return Promise.reject('SELF');
      }
            
      const transferOption = context?.states?.selectedMtoId;
      const beneficiaryDetails = context?.states?.beneficiaryDetails;

      try {
        if (!transferOption || !beneficiaryDetails) {
          setCheckingPromoCode(false);
          return Promise.reject('INVALID');
        }

        // Use transfer orchestration for promo code validation
        const validationResult = await validatePromoCodeTransfer({
          mtoId: transferOption,
          beneficiaryId: beneficiaryDetails?.beneficiaryId || '',
          beneficiaryDetails,
          amount: parseFloat(
            String(context?.states?.sendAmountIncludeFeesAndVat || 0)
          ),
          includeFeesAndVatOnSender:
            context?.states?.includeFeesAndVatOnSender ?? false,
          fromSAR: context?.states?.fromSAR ?? true,
          purposeOfTransfer: context?.states?.purposeOfTransfer || '',
          sendAmount: context?.states?.sendAmount,
          sendAmountIncludeFeesAndVat:
            context?.states?.sendAmountIncludeFeesAndVat,
          receiveAmount: context?.states?.receiveAmount,
          receiveAmountIncludeFeesAndVat:
            context?.states?.receiveAmountIncludeFeesAndVat,
          sourceWalletNumber: String(userWallets?.[0]?.id || ''),
          sourceConsumerId: String(userConsumerId || ''),
          senderOccupation: userOccupation,
          isGlobalWallet:
            context?.states?.journeyMode ===
            TransferJourneyMode.GLOBAL_WALLET,
          // Send the applied code so the backend can validate it (legacy parity)
          ...(code
            ? isRefCode
              ? {referralCode: code}
              : {promoCode: code}
            : {}),
        });

        setCheckingPromoCode(false);

        if (!validationResult.success) {
          return Promise.reject(validationResult);
        }

        if (!validationResult.validateResponse) {
          return Promise.reject('INVALID');
        }

        // Transform validation result to context values (UI layer)
        // Preserve existing OTP_Details if adapter doesn't extract it
        const existingOTP_Details = context?.states?.OTP_Details as
          | {purpose: string; params: Record<string, string>}
          | undefined;
        const mappedResult = mapPromoCodeContextValues(
          validationResult,
          transferOption,
          code,
          isRefCode,
          existingOTP_Details
        );

        // Set headers if needed (e.g., MoneyGram)
        if (mappedResult.headers) {
          API.setHeaderData(mappedResult.headers);
        }

        // Check if promo code is invalid
        if (!mappedResult.isValidPromoCode) {
          return Promise.reject('INVALID');
        }

        // Update context with mapped values
        context?.setValues?.(mappedResult.contextValues);

        return Promise.resolve(mappedResult.discount);
      } catch (e) {
        return Promise.reject(e);
      } finally {
        setCheckingPromoCode(false);
      }
    },
    [context, referralCode, userWallets, userConsumerId, userOccupation]
  );

  return {
    checkingPromoCode,
    validatePromoCode,
  };
};
