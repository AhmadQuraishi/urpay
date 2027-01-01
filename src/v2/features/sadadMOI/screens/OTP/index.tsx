import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import {MOIStackParamList} from 'src/v2/features/sadadMOI/routes/types';

import {Util} from 'src/util';

import {useMOIOtpController} from './useController';

type Props = NativeStackScreenProps<MOIStackParamList, 'SadadMOIOtp'>;

const SadadMOIOtp: React.FC<Props> = () => {
  const {onExecute, OTPParams, submitting} = useMOIOtpController();

  return (
    <ScreenWithOTP
      onCompleteOTP={onExecute}
      loading={submitting}
      data={{
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.MOI_SADAD,
        ...OTPParams,
      }}
    />
  );
};

export default SadadMOIOtp;
