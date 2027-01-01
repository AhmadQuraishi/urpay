import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import useController from './useController';

const QRPaymentOTPScreen: React.FC = () => {
  const {onCompleteOTP, purpose, params, formattedAmount} = useController();

  return (
    <ScreenWithOTP
      secureText={false}
      sms={true}
      data={{
        purpose,
        currency: 'SAR',
        AMOUNT: formattedAmount,
        params: params as any,
      }}
      onCompleteOTP={onCompleteOTP}
    />
  );
};

export default React.memo(QRPaymentOTPScreen);
