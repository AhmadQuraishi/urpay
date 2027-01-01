import {useCallback, useMemo, useRef} from 'react';
import {useInternationalTransferContext} from '../../context/useInternationalTransferContext';
import {prepareOTPData} from '../../utils/transferUtils';
import {useTransferExecution} from '../../hooks/useTransferExecution';

export const useController = () => {
  const context = useInternationalTransferContext();
  const isExecutingRef = useRef(false);

  // Get data from context
  const otpDetails = context?.states?.OTP_Details;
  const transferOption = context?.states?.selectedMtoId;

  // Prepare OTP data using business layer
  const otpData = useMemo(() => prepareOTPData(otpDetails), [otpDetails]);

  // Use transfer execution hook
  const {executeTransfer, executing} = useTransferExecution({context});

  // Handle OTP completion - execute transfer based on MTO
  const onCompleteOTP = useCallback(
    async (otpResponse: any) => {
      // Prevent double execution
      if (isExecutingRef.current) {
        console.warn(
          '⚠️ onCompleteOTP already executing, skipping duplicate call'
        );
        return;
      }

      if (!transferOption) {
        console.error('❌ Missing transferOption in OTP screen');
        return;
      }

      try {
        isExecutingRef.current = true;
        // OTP is already validated by ScreenWithOTP, now execute transfer
        await executeTransfer(transferOption);
      } finally {
        isExecutingRef.current = false;
      }
    },
    [transferOption, executeTransfer]
  );

  return {
    otpData,
    onCompleteOTP,
    executing,
  };
};
