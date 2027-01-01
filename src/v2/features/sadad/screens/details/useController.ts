import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import SadadUtils, {BILL_CASES, MergedBillT, PAYMENT_TYPES} from '../../util';
import {SetToast} from 'src/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useNavigation} from '@react-navigation/core';
import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import {RouteProp, useRoute} from '@react-navigation/native';
import API from 'src/api';
import {DeleteBillRef} from './components/deleteModal';
import {SadadScheduledConfigT} from 'src/v2/features/sadad/api/types';

export const useBillDetailsController = () => {
  const {AppStylesV2} = useTheme();

  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [billDetails, setBillDetails] = useState<MergedBillT | void>();
  const [scheduleConfig, setScheduleConfig] = useState<SadadScheduledConfigT>();
  const deleteRef = useRef<DeleteBillRef>(null);

  const dispatch = useDispatch();

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadBillDetails'>>();

  const {provider} = route.params || {};

  const bill = useMemo(
    () => (billDetails || route.params?.bill || {}) as MergedBillT,
    [billDetails, route.params?.bill]
  );

  const billDisplayName = useMemo(
    () =>
      SadadUtils.GetBillName({
        alias: bill.alias,
        billerNameAr: bill.billerNameAr,
        billerNameEn: bill.billerNameEn,
      }),
    [bill.alias, bill.billerNameAr, bill.billerNameEn]
  );

  const {
    billId,
    billStatusCode,
    billAmount,
    billNumber,
    billingAccount,
    savedNeededFlag,
    typeOfPayment = PAYMENT_TYPES.POSTPAID,
    exactPaymentRequired,
  } = bill;

  useEffect(() => {
    setLoading(true);
    Promise.allSettled([getBillDetails(), getScheduleConfig()]).then(() => {
      setLoading(false);
    });
  }, []);

  const withScheduleBtn = SadadUtils.IsRecurringBill(bill);

  const billCase = SadadUtils.GetBillCase({
    billStatusCode,
    exactPaymentRequired,
    typeOfPayment,
    billAmount,
  });

  const {status, statusColor} = SadadUtils.GetBillStatusText(
    billStatusCode,
    typeOfPayment,
    AppStylesV2
  );

  const getBillDetails = async () => {
    try {
      setLoading(true);
      const data = await SadadUtils.GetBillDetails(bill);
      setBillDetails(data);
    } catch (e: any) {
      //E022019; if bill does not exist on SADAD
      if (e.errorCode === 'E022019') {
        deleteRef.current?.open();
      } else {
        setIsError(true);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        navigation.goBack();
      }
    } finally {
      setLoading(false);
    }
  };

  const getScheduleConfig = async () => {
    try {
      const {list} = await SadadUtils.GetScheduleConfig({
        status: ['ACTIVE', 'PAUSED'],
        limit: 1,
        paymentTargetId: billNumber || billingAccount,
      });
      setScheduleConfig(list[0]);
    } catch (e: any) {
      console.error({GetScheduleConfigError: e, message: e?.message});
    }
  };

  const onPressEdit = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD.EDIT_BILL, {bill, provider});
  }, [bill, navigation, provider]);

  const onPressDelete = useCallback(() => {
    deleteRef.current?.open();
  }, []);

  const onPressSchedule = useCallback(() => {
    if (scheduleConfig) {
      navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.DETAILS, {
        bill,
      });
    } else {
      navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.CONFIG, {
        bill,
      });
    }
  }, [bill, navigation, scheduleConfig]);

  const CTA = useMemo(() => {
    let label = 'Pay.Tab';
    if (
      [
        BILL_CASES.PAID_ACCEPTS_OVERPAY,
        BILL_CASES.OVERPAID_ACCEPTS_OVERPAY,
      ].includes(billCase as never)
    ) {
      label = 'OverpayBill.Button';
    }
    return {
      label,
      action: SadadUtils.PayBillAction(bill, provider),
    };
  }, [bill, billCase, provider]);

  const hideCTAs = isError || loading;
  const withEditButton = !savedNeededFlag && !!billId && !hideCTAs;

  const isBottomHidden = hideCTAs || typeof CTA.action !== 'function';

  return {
    loading,
    setLoading,
    bill,
    provider,
    status,
    statusColor,
    withEditButton,
    isBottomHidden,
    withScheduleBtn,
    CTA,
    deleteRef,
    onPressEdit,
    onPressDelete,
    onPressSchedule,
  };
};
