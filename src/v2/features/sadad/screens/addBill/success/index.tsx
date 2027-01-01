import React from 'react';

import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';

import {useAddBillSuccessController} from './useController';
import ScheduleButton from 'src/v2/features/sadad/components/scheduleButton';

const SadadAddBillSuccess = () => {
  const {buttons, bill} = useAddBillSuccessController();

  return (
    <ScreenWithSuccess
      ignoreDidGoBackShit
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={{key: 'neoC&P.BillAdd.Description'}}
      {...buttons}>
      <ScheduleButton bill={bill} />
    </ScreenWithSuccess>
  );
};

export default SadadAddBillSuccess;
