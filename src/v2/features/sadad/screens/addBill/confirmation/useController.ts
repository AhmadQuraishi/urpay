import {useCallback, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {ConfirmSheetRef} from 'src/v2/components/templates/sheets/confirmSheet';
import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import SadadUtils, {PAYMENT_TYPES} from 'src/v2/features/sadad/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';

export const useAddBillConfirmationController = () => {
  const [loading, setLoading] = useState(false);

  const modalRef = useRef<ConfirmSheetRef>(null);

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadAddBillConfirmation'>>();

  const {bill, provider} = route.params || {};

  const {
    alias,
    billerId,
    billNumber,
    billingAccount,
    typeOfPayment = PAYMENT_TYPES.POSTPAID,
  } = bill || {};

  const {serviceTypeEn} = provider;

  const dispatch = useDispatch();

  const onConfirm = useCallback(async () => {
    try {
      setLoading(true);
      const params = {
        alias: alias!,
        billerId,
        serviceType: serviceTypeEn,
        billingAccount: billingAccount!,
        billNumber: SadadUtils.GetBillNumber({
          billNumber: billNumber!,
          billerId,
        }),
        typeOfPayment: typeOfPayment || PAYMENT_TYPES.POSTPAID, // for unsaved bill, it will always be Postpaid
      };
      const response = await API.API_Calls.SADADv2.AddSadadBill(params);
      if (response.withError) {
        throw response;
      }
      navigation.navigate(PrivateRoutes.SADAD.ADD_BILL.SUCCESS, {
        bill,
        provider,
      });
    } catch (e: any) {
      console.error({onConfirmSaveError: e, message: e?.message});
      if (e?.errorCode === 'E550023') {
        modalRef.current?.open();
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } finally {
      setLoading(false);
    }
  }, [dispatch, navigation, bill, provider]);

  const onPayLater = useCallback(() => {
    modalRef.current?.close();
    navigation.popToTop();
  }, [navigation]);

  const onPayNow = useCallback(() => {
    const payBillAction = SadadUtils.PayBillAction(bill, provider);
    onPayLater();
    if (payBillAction) {
      payBillAction();
    }
  }, [bill, onPayLater, provider]);

  return {modalRef, loading, onConfirm, onPayNow, onPayLater};
};
