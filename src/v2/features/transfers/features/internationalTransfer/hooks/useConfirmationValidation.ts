/**
 * Hook for handling confirmation screen validation logic
 */

import {useCallback} from 'react';
import {
  InternationalTransferScreenNames,
  IInternationalTransferContext,
} from '../types';

export interface IUseConfirmationValidationProps {
  context: IInternationalTransferContext;
}

export const useConfirmationValidation = ({
  context,
}: IUseConfirmationValidationProps) => {
  const onConfirm = useCallback(
    async (setLoading: (loading: boolean) => void) => {
      setLoading(true);
      const OTP_Details = context?.states?.OTP_Details;
      const validateResponse = context?.states?.validateResponse;
      const amlTransactionCheckId = context?.states?.amlTransactionCheckId;
      const sarAmountIncludeFees = context?.states?.sendAmountIncludeFeesAndVat;

      // OTP_Details should always exist - validation happens before reaching confirmation
      // (either from initial validation in purposeOfTransfer screen or from promo code validation)
      // If missing, it's a critical error - navigate back to prevent invalid state
      if (!OTP_Details) {
        console.error(
          '❌ Critical: Missing OTP_Details in confirmation screen - validation should have been done before',
          {
            transferOption: context?.states?.selectedMtoId,
            promoCode: context?.states?.promoCode,
          }
        );
        // Navigate back to prevent invalid state
        context?.goToPrev?.();
        setLoading(false);
        return;
      }

      // Ensure validateResponse exists (construct minimal if needed)
      if (!validateResponse) {
        const amount = sarAmountIncludeFees || 0;
        context?.setValues?.({
          validateResponse: {
            amlTransactionCheckId:
              OTP_Details?.params?.amlTransactionCheckId ||
              amlTransactionCheckId ||
              '',
            sourceAmount: {value: amount},
          },
        });
      }

      // Navigate to OTP screen
      context?.goToScreen?.(
        InternationalTransferScreenNames.OTP,
        {screenNameSuffix: context?.states?.selectedMtoId}
      );
      setLoading(false);
    },
    [context]
  );

  return {onConfirm};
};
