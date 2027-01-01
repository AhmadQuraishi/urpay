import useBraceletOTPController from './controller';
import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';

const BraceletIssuanceOTP: React.FC = () => {
  const {purpose, onSubmit} = useBraceletOTPController();

  return (
    <ScreenWithOTP
      secureText={false}
      sms
      data={{purpose}}
      onCompleteOTP={onSubmit}
    />
  );
};

export default React.memo(BraceletIssuanceOTP);
