import React from 'react';
import useController from './controller';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
const OTPScreen: React.FC = () => {
  // Preload ad for success screen

  const {executing, totalAmount, handleExecute, otpPurpose} = useController();

  return (
    <ScreenWithOTP
      data={{
        purpose: otpPurpose,
      }} onCompleteOTP={(body: any)=>handleExecute()}    />
  );
};

export default React.memo(OTPScreen);

