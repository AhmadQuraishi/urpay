import React from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import {useSetPinController} from './useController';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {PremiumStackParamList} from 'src/v2/features/premium/routes/types';

type Props = NativeStackScreenProps<PremiumStackParamList, 'PremiumSetPin'>;

const PremiumSetPin: React.FC<Props> = () => {
  const {onSubmit} = useSetPinController();

  return (
    <ScreenWithVerificationCode
      headerProps={{
        headerLabel: {key: 'SetPINCode.Title'},
        subTitleLabel: {key: 'SetPINCode.Des'},
        closeIndicator: 'POP',
      }}
      secureText
      onSubmit={onSubmit}
    />
  );
};

export default PremiumSetPin;
