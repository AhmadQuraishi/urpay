import React from 'react';

import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {Util} from 'src/util';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import {HOIBillsStackParamList} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {useHOIBillsOTPController} from './useController';

type Props = NativeStackScreenProps<
  HOIBillsStackParamList,
  typeof PrivateRoutes.HOI_BILLS.OTP
>;

const HOIBillsOTP: React.FC<Props> = () => {
  const {executing, params, onCompleteOTP} = useHOIBillsOTPController();

  return (
    <ScreenWithOTP
      loading={executing}
      onCompleteOTP={onCompleteOTP}
      data={{
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.HOI_BILLS,
        params,
      }}
      headerProps={{
        headerLabel: {key: 'VerificationCode.Title'},
        subTitleLabel: undefined,
        closeIndicator: 'BOTH',
      }}
    />
  );
};

export default HOIBillsOTP;
