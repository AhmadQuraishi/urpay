import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {useCallback, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {RouteProp, useRoute} from '@react-navigation/native';
import {useNavigation} from '@react-navigation/core';
import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import SadadUtils from 'src/v2/features/sadad/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import languageUtil from 'src/util/languageUtil';

export const useController = () => {
  const [submitting, setSubmitting] = useState(false);

  const dispatch = useDispatch();

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<
      RouteProp<SadadBillsStackParamList, 'SadadBillScheduleConfirmation'>
    >();

  const {allowPartialPayment, bill, maximumAmount, frequencyInfo, paymentId} =
    route.params || {};

  const {
    billerNameEn,
    billerNameAr,
    billerId,
    billingAccount,
    billNumber,
    alias,
  } = bill;

  const billData = useMemo(
    () => [
      {
        id: '1',
        title: {key: 'neoC&P.BillSum.Label1'},
        subtitle: alias,
      },
      {
        id: '2',
        title: {key: 'neoC&P.AAmCC.Label4'},
        subtitle: `${languageUtil.GetVariableTranslation({en: billerNameEn, ar: billerNameAr})} ${billerId}`,
      },
      {
        id: '3',
        title: {key: 'neoC&P.AAmCC.Label6'},
        subtitle: billNumber || billingAccount,
      },
    ],
    [alias, billNumber, billerId, billerNameAr, billerNameEn, billingAccount]
  );

  const onConfirm = useCallback(async () => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.SADADv2.ValidateScheduleSadadBill({
        ...SadadUtils.GetScheduleAPIParams(route.params),
        scheduledPaymentId: paymentId,
      });
      if (response.withError) {
        throw response;
      }
      API.setHeaderData({
        payloadSignature: response.http_header?.SadadScheduleSignatureToken,
      });
      navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.OTP, route.params);
    } catch (e: any) {
      console.error({getBillsError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setSubmitting(false);
    }
  }, [dispatch, navigation, paymentId, route.params]);

  return {
    billData,
    submitting,
    maximumAmount,
    frequencyInfo,
    allowPartialPayment,
    onConfirm,
  };
};
