// @flow
import {useNavigation, useRoute} from '@react-navigation/native';
import React from 'react';

import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import {Util} from 'src/util';
import {useChangePinVerificationController} from './controller';
import {useCardsContext} from '../../../../context';

type Props = {};

interface RouteParams {
  newPin?: string;
}

const CardsSettingsChangePinVerificationCode = (props: Props) => {
  const navigation = useNavigation();
  const route = useRoute();
  const {vpan} = useCardsContext();

  const {newPin} = (route.params as RouteParams) || {};

  const {onSubmit, loading} = useChangePinVerificationController({
    newPin: newPin || '',
    vPan: vpan || '',
    onSuccess: () => {
      console.log('PIN changed successfully');
    },
    onError: (error) => {
      console.error('PIN change failed:', error);
    },
  });

  const data = {
    purpose: Util.Constants.OTP_GENERATION_PURPOSE.CARD_CHANGE_PIN,
    params: newPin ? [newPin] : [],
  };

  return (
    <ScreenWithOTP
      headerProps={{
        headerLabel: {key: 'VerificationCode.Title'},
        subTitleLabel: {key: 'VerificationCode.Des'},
        closeIndicator: 'POP',
      }}
      secureText={false}
      loading={loading}
      data={data}
      onCompleteOTP={onSubmit}
    />
  );
};

export default CardsSettingsChangePinVerificationCode;
