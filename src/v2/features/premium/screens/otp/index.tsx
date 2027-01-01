import * as React from 'react';
import {Util} from 'src/util';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import usePremiumOTPController from './useController';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {PremiumStackParamList} from 'src/v2/features/premium/routes/types';

type Props = NativeStackScreenProps<PremiumStackParamList, 'PremiumOTP'>;

const PremiumOTP: React.FC<Props> = () => {
  const {onSubmit, OTPParams} = usePremiumOTPController();

  return (
    <ScreenWithOTP
      secureText={false}
      sms
      data={{
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.PREMIUM_SUBSCRIPTION,
        ...OTPParams,
      }}
      onCompleteOTP={onSubmit}
    />
  );
};

export default PremiumOTP;
