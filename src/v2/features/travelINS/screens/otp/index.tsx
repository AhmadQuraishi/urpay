import React from 'react';
import { Util } from 'src/util';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import useTravelINSOTPController from './useController';

const TravelINSOTP = () => {
  const { onCompleteOTP } = useTravelINSOTPController();

  return (
    <ScreenWithOTP
      secureText={false}
      sms
      data={{
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.TAKAFUL,
      }}
      onCompleteOTP={onCompleteOTP}
    />
  );
};

export default React.memo(TravelINSOTP);
