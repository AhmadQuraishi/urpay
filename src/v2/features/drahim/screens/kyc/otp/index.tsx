import React, { memo } from 'react';
import ScreenWithOTP from '../../../../../components/templates/screens/screenWithOTP';
import useVerificationController from './controller';


const DrahimVerification: React.FC = () => {
  const { data, onCompleteOTP } = useVerificationController();

  return <ScreenWithOTP data={data} onCompleteOTP={onCompleteOTP} />;
};

export default memo(DrahimVerification);
