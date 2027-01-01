import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import useESimOTPController from './controller';

const ESimOTP: React.FC = () => {
  const {onSubmit, purpose} = useESimOTPController();

  return (
    <ScreenWithOTP
      secureText={false}
      sms={true}
      data={{
        purpose: purpose,
      }}
      onCompleteOTP={onSubmit}
    />
  );
};

export default React.memo(ESimOTP);
