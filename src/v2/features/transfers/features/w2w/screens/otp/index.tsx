import React from 'react';
import {useController} from './useController';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';

const W2WTransferOTPScreen: React.FC = () => {
  const {onCompleteOTP, purpose, otpParams, formattedAmount} = useController();
  return (
    <ScreenWithOTP
      secureText={false}
      sms={true}
      data={{
        purpose,
        currency: 'SAR',
        AMOUNT: formattedAmount,
        params: otpParams as any,
      }}
      onCompleteOTP={onCompleteOTP}
    />
  );
};

export default React.memo(W2WTransferOTPScreen);