import React, { memo } from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import useWithdrawVerificationController from './controller';

const DrahimWithdrawVerification: React.FC = () => {
  const { data, onCompleteOTP } = useWithdrawVerificationController();

  return <ScreenWithOTP data={data} onCompleteOTP={onCompleteOTP} />;
};

export default memo(DrahimWithdrawVerification);
