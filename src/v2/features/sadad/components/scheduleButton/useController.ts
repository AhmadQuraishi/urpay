import {useCallback, useMemo, useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/core';

import {SadadNavigationProp} from 'src/v2/features/sadad/routes/types';
import SadadUtils, {MergedBillT} from 'src/v2/features/sadad/util';

import {ConfirmSheetRef} from 'src/v2/components/templates/sheets/confirmSheet';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export type ControllerProps = {
  bill: MergedBillT;
};

export const useScheduleBtnController = (props: ControllerProps) => {
  const [loading, setLoading] = useState(false);

  const modalRef = useRef<ConfirmSheetRef>(null);

  const navigation = useNavigation<SadadNavigationProp>();

  const {bill} = props;

  const isScheduleBtn = useMemo(() => SadadUtils.IsRecurringBill(bill), [bill]);

  const onCancelSchedule = useCallback(() => {
    modalRef.current?.close();
  }, []);

  const onSaveBill = useCallback(() => {
    modalRef.current?.close();
    navigation.navigate(PrivateRoutes.SADAD.ADD_BILL.FORM, {
      billerId: bill?.billerId || bill?.billerID,
      bill,
      isScheduleFlow: true,
    });
  }, [bill, navigation]);

  const onScheduleBill = useCallback(async () => {
    if (!bill.billId || bill.savedNeededFlag) {
      setLoading(true);
      const foundBill = await SadadUtils.FindBillFromList(bill);
      if (foundBill) {
        navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.CONFIG, {
          bill: {...bill, ...foundBill} as MergedBillT,
        });
        return;
      }
    }
    setLoading(false);
    modalRef.current?.open();
  }, [bill, navigation]);

  return {
    loading,
    modalRef,
    isScheduleBtn,
    onScheduleBill,
    onSaveBill,
    onCancelSchedule,
  };
};
