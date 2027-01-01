import React from 'react';

import {Util} from 'src/util';
import {useController} from './useController';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadBillScheduleOTP'
>;

const SadadBillScheduleOTP: React.FC<Props> = () => {
  const {onExecute, loading, OTPParams} = useController();

  return (
    <ScreenWithOTP
      onCompleteOTP={onExecute}
      loading={loading}
      data={{
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.SADAD_SCHEDULED_PAYMENT,
        ...OTPParams,
      }}
    />
  );
};

export default SadadBillScheduleOTP;
