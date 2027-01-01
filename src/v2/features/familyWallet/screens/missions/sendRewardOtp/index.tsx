import React from 'react';
import useController from './controller';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';

const SendRewardOTP = () => {
  const {otpData, onCompleteOTP, isLoading} = useController();
  return (
    <ScreenWithOTP
      data={otpData}
      onCompleteOTP={onCompleteOTP}
      loading={isLoading}
    />
  );
};

export default React.memo(SendRewardOTP);
