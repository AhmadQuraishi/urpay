import * as React from 'react';

import {useConfirmPinController} from './useController';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {PremiumStackParamList} from 'src/v2/features/premium/routes/types';

type Props = NativeStackScreenProps<PremiumStackParamList, 'PremiumConfirmPin'>;

const PremiumConfirmPin: React.FC<Props> = () => {
  const {onSubmit} = useConfirmPinController();

  return (
    <ScreenWithVerificationCode
      headerProps={{
        headerLabel: {key: 'ConfirmPinCode.Title'},
        subTitleLabel: {key: 'ConfirmPinCode.Des'},
        closeIndicator: 'POP',
      }}
      secureText={true}
      onSubmit={onSubmit}
    />
  );
};

export default PremiumConfirmPin;
