import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import useController from './useController';

const OTPScreen: React.FC = () => {
  const {
    onCompleteOTP,
    purpose,
    params,
    formattedAmount,
    autoGenerate,
    otpRef,
  } = useController();

  return (
    <ScreenWithOTP
      secureText={false}
      sms={true}
      data={{
        purpose: purpose,
        currency: 'SAR',
        AMOUNT: formattedAmount,
        params: params as any,
        ...(otpRef && {otpRef}),
      }}
      onCompleteOTP={onCompleteOTP}
      autoGenerate={autoGenerate}
    />
  );
};

export default React.memo(OTPScreen);
