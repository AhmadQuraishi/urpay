import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import {useSadadSuccessController} from './useController';
import ScheduleButton from 'src/v2/features/sadad/components/scheduleButton';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadBillSuccess'
>;

const SadadBillSuccess: React.FC<Props> = () => {
  const {bills, onPressDone} = useSadadSuccessController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={{key: 'neoC&P.AdBill.SuccessMsg2'}}
      primaryButton={{
        label: {key: 'General.Done'},
        onCustomPress: onPressDone,
      }}>
      {bills?.length === 1 && <ScheduleButton bill={bills[0]} />}
    </ScreenWithSuccess>
  );
};

export default SadadBillSuccess;
