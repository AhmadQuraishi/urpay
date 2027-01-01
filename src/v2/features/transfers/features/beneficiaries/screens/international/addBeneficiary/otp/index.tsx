/**
 * OTP Screen for International Beneficiary Creation
 */

import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import {Util} from 'urpay/utils';
import {useController} from './useController';

const OTPScreen: React.FC = () => {
  const {handleOTPComplete} = useController();

  return (
    <ScreenWithOTP
      data={{
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
      }}
      onCompleteOTP={handleOTPComplete}
    />
  );
};

export default React.memo(OTPScreen);

