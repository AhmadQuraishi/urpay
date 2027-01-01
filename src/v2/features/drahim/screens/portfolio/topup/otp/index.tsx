import React, { memo } from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import useTopupVerificationController from './controller';

const DrahimTopupVerification: React.FC = () => {
  const { data, onCompleteOTP } = useTopupVerificationController();

  return <ScreenWithOTP data={data} onCompleteOTP={onCompleteOTP} />;
};

export default memo(DrahimTopupVerification);
