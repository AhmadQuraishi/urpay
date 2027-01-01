import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import {useSadadSuccessController} from './useController';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadBillScheduleSuccess'
>;

const SadadBillScheduleSuccess: React.FC<Props> = () => {
  const {description, onPressDone} = useSadadSuccessController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={description}
      primaryButton={{
        label: {key: 'General.Done'},
        onCustomPress: onPressDone,
      }}
    />
  );
};

export default SadadBillScheduleSuccess;
