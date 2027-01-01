import React, {memo} from 'react';

import {ControllerProps, useScheduleBtnController} from './useController';
import Button from 'src/v2/components/atoms/button';
import ConfirmSheet from 'src/v2/components/templates/sheets/confirmSheet';

type Props = ControllerProps & {};

const ScheduleButton: React.FC<Props> = (props) => {
  const {
    modalRef,
    loading,
    onScheduleBill,
    isScheduleBtn,
    onSaveBill,
    onCancelSchedule,
  } = useScheduleBtnController(props);

  if (!isScheduleBtn) {
    return null;
  }

  return (
    <>
      <Button
        label={{key: 'ScheduleThisPayment.Button'}}
        type={'tertiary_default'}
        onPress={onScheduleBill}
        iconName={'CalendarII'}
        iconSize={16}
        skeleton={loading}
        disabled={loading}
        appearance={'button_medium'}
        style={{marginVertical: 9}}
      />
      <ConfirmSheet
        ref={modalRef}
        onConfirm={onSaveBill}
        onCancel={onCancelSchedule}
        titleLabel={{key: 'neopC&P.UnsavedBill.Title'}}
        descriptionLabel={{key: 'neopC&P.UnsavedBill.Description'}}
        cancelButtonLabel={{key: 'SaveBill.Button'}}
        confirmButtonLabel={{key: 'Cancel.Button'}}
        iconName="paymentNav"
      />
    </>
  );
};

export default memo(ScheduleButton);
