import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import {useController} from './useController';

const OTP: React.FC = () => {
  const {otpData, onCompleteOTP, executing} = useController();

  return (
    <ScreenWithOTP
      data={otpData}
      onCompleteOTP={onCompleteOTP}
      loading={executing}
    />
  );
};

export default React.memo(OTP);
