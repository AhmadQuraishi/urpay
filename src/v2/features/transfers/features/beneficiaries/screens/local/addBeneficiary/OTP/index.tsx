import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import {Util} from 'urpay/utils';
import useController from './useController';

const AddBeneficiaryOTPScreen: React.FC = () => {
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

export default AddBeneficiaryOTPScreen;
