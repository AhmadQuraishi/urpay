import React, {useCallback, useMemo, useRef, useState} from 'react';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import SadadUtils, {
  MergedBillT,
  PAYMENT_TYPES,
  SCHEDULE_STATUS,
} from '../../../util';
import {SetToast} from 'src/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import {RouteProp, useFocusEffect, useRoute} from '@react-navigation/native';
import API from 'src/api';
import {SadadScheduledConfigT} from 'src/v2/features/sadad/api/types';
import {ScheduleFieldsT} from 'src/v2/features/sadad/components/scheduleFields';
import moment from 'moment/moment';
import {useTranslation} from 'react-i18next';
import {useScheduledTransactionsData} from 'src/v2/features/sadad/hooks/useScheduledTransactionsData';
import {LabelTranslationType} from 'src/v2/components/atoms/text';

export const useBillDetailsController = () => {
  const {AppStylesV2} = useTheme();

  const [loading, setLoading] = useState(false);
  const [billDetails, setBillDetails] = useState<MergedBillT | void>();
  const [scheduleConfig, setScheduleConfig] = useState<SadadScheduledConfigT>();

  const cancelRef = useRef<any>(null);
  const pauseRef = useRef<any>(null);

  const dispatch = useDispatch();
  const {t} = useTranslation();

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadBillScheduleDetails'>>();

  const transactionsData = useScheduledTransactionsData(scheduleConfig!);

  const bill = useMemo(
    () => (billDetails || route.params?.bill || {}) as MergedBillT,
    [billDetails, route.params?.bill]
  );

  const {
    billStatusCode,
    billNumber,
    billingAccount,
    typeOfPayment = PAYMENT_TYPES.POSTPAID,
  } = bill;

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      Promise.allSettled([getBillDetails(), getScheduleConfig()]).then(() => {
        setLoading(false);
      });
    }, [])
  );

  const {status, statusColor} = SadadUtils.GetBillStatusText(
    billStatusCode,
    typeOfPayment,
    AppStylesV2
  );

  const {
    status: scheduleStatus,
    nextProcessingDate,
    amount,
    paymentFrequency,
    monthDay,
    startDate,
    endDate,
    weekDay,
    executionDate,
    id: scheduledBillId,
    isPartialPaymentAllowed,
  } = scheduleConfig || {};

  const frequencyInfo: ScheduleFieldsT = {
    weekDay,
    executionDate,
    startDate,
    endDate,
    frequency: paymentFrequency!,
    executionDay: monthDay ? String(monthDay) : '',
  };

  const isPaused = scheduleStatus === 'PAUSED';

  const progress = useMemo(() => {
    let left = moment(nextProcessingDate, 'DD-MM-YYYY')
      .startOf('day')
      .diff(moment().startOf('day'), 'days');
    let total = Math.ceil(left / 30) * 30;
    let [color, title, subtitle, opacity]: [
      string,
      LabelTranslationType,
      LabelTranslationType,
      number,
    ] = [
      AppStylesV2.content_accent,
      {
        key: 'SchedPy.UpCpming.Label6',
        interpolationMap: {value: nextProcessingDate ? left : '--'},
      },
      {key: 'SchedPy.UpCpming.Hint'},
      1,
    ];
    if (scheduleStatus === 'COMPLETED') {
      color = AppStylesV2.content_positive;
      total = 30;
      left = 30;
      title = {key: 'General.Done'};
      subtitle = {key: 'SchedPy.UpCpming.Hint2'};
    } else if (scheduleStatus === 'CANCELLED') {
      total = 30;
      left = 30;
      color = AppStylesV2.content_negative;
      title = {key: 'Canceled.Status'};
      subtitle = {key: 'neopMusaned.SchedDets.Hint1'};
    } else if (scheduleStatus === 'PAUSED') {
      opacity = 0.5;
      color = AppStylesV2.content_accent;
      title = {
        key: 'SchedPy.UpCpming.Label6',
        interpolationMap: {value: '--'},
      };
    } else if (left <= 2) {
      color = AppStylesV2.content_negative;
    }
    return {
      subtitle,
      total,
      left,
      color,
      title,
      opacity,
    };
  }, [AppStylesV2, nextProcessingDate, scheduleStatus]);

  const onCancelScheduleBill = React.useCallback(async () => {
    try {
      cancelRef.current?.close();
      setLoading(true);
      const response = await API.API_Calls.SADADv2.UpdateScheduledBillStatus({
        scheduledPaymentId: scheduledBillId!,
        action: SCHEDULE_STATUS.CANCEL,
      });
      if (response.withError) {
        throw response;
      }
      dispatch(SetToast(t('Scheduled.NextPay.SuccessMsg'), 'success'));
      cancelRef.current.close();
      navigation.popToTop();
      navigation.goBack();
    } catch (e: any) {
      console.error({getBillsError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [dispatch, navigation, scheduledBillId, t]);

  const getScheduleConfig = useCallback(async () => {
    try {
      const {list} = await SadadUtils.GetScheduleConfig({
        paymentTargetId: billNumber || billingAccount,
        limit: 1,
      });
      setScheduleConfig(list[0]);
    } catch (e: any) {
      console.error({GetScheduleConfigError: e, message: e?.message});
    }
  }, [billNumber, billingAccount]);

  const onPauseResumeSchedule = useCallback(async () => {
    try {
      cancelRef.current?.close();
      pauseRef.current?.close();
      setLoading(true);
      const response = await API.API_Calls.SADADv2.UpdateScheduledBillStatus({
        scheduledPaymentId: scheduledBillId!,
        action: isPaused ? SCHEDULE_STATUS.RESUME : SCHEDULE_STATUS.PAUSE,
      });
      if (response.withError) {
        throw response;
      }
      dispatch(
        SetToast(
          t(isPaused ? 'neoC&P.Pause.SuccessMsg2' : 'neoC&P.Pause.SuccessMsg1'),
          'success'
        )
      );
      await getScheduleConfig();
    } catch (e: any) {
      console.error({getBillsError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [dispatch, getScheduleConfig, isPaused, scheduledBillId, t]);

  const onPressPauseResume = useCallback(() => {
    if (isPaused) {
      onPauseResumeSchedule();
      return;
    }
    pauseRef.current?.open();
  }, [isPaused, onPauseResumeSchedule]);

  const getBillDetails = async () => {
    try {
      setLoading(true);
      const data = await SadadUtils.GetBillDetails(bill);
      setBillDetails(data);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const onPressEdit = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.CONFIG, {
      bill,
      config: scheduleConfig,
    });
  }, [bill, navigation, scheduleConfig]);

  const onPressCancel = useCallback(() => {
    cancelRef.current?.open();
  }, []);

  const onViewTransactions = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.TRANSACTIONS, {
      config: scheduleConfig!,
    });
  }, [navigation, scheduleConfig]);

  const onPressReschedule = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.CONFIG, {
      bill,
    });
  }, [bill, navigation]);

  return {
    paymentFrequency,
    isPaused,
    scheduleStatus,
    progress,
    frequencyInfo,
    loading,
    bill,
    status,
    statusColor,
    isPartialPaymentAllowed,
    amount,
    cancelRef,
    pauseRef,
    transactionsData,
    onPressEdit,
    onPressCancel,
    onCancelScheduleBill,
    onPressPauseResume,
    onPauseResumeSchedule,
    onPressReschedule,
    onViewTransactions,
  };
};
