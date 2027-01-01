import React from 'react';
// Controller
import {useController} from './useController';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';

const LoginOTP: React.FC = () => {
  // Controller
  const {submitting, handleOnCompleteOtp, data} = useController();

  return (
    <ScreenWithOTP
      onCompleteOTP={handleOnCompleteOtp}
      loading={submitting}
      data={data}
    />
  );
};

export default LoginOTP;
