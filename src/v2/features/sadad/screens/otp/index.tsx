import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';
import {useSadadOTPController} from 'src/v2/features/sadad/screens/otp/useController';

import {Util} from 'src/util';

type Props = NativeStackScreenProps<SadadBillsStackParamList, 'SadadBillOTP'>;

const SadadBillOTP: React.FC<Props> = () => {
  const {submittingBill, OTPParams, onInitiatePayment} =
    useSadadOTPController();

  return (
    <ScreenWithOTP
      onCompleteOTP={onInitiatePayment}
      loading={submittingBill}
      data={{
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.SADAD_BULK_PAYMENT,
        ...OTPParams,
      }}
    />
  );
};

export default SadadBillOTP;
