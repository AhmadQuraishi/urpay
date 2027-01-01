import {useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';
import moment from 'moment/moment';

import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import SadadUtils from 'src/v2/features/sadad/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import API from 'src/api';
import {usePreloadAd} from 'src/v2/features/advertisements/hooks/useAdController';
import {SetToast} from 'src/redux/redux.actions';
import {getUserPoiNumber, getUserWallets} from 'src/redux/redux.selectors';
import {Util} from 'src/util';

export const useSadadOTPController = () => {
  const [submittingBill, setSubmittingBill] = useState(false);

  const dispatch = useDispatch();

  const poiNumber = useSelector(getUserPoiNumber);
  const userWallets = useSelector(getUserWallets);

  const navigation = useNavigation<SadadNavigationProp>();
  const route = useRoute<RouteProp<SadadBillsStackParamList, 'SadadBillOTP'>>();

  const {bills, totalAmount, xPaymentSignature} = route.params || {};

  usePreloadAd(PrivateRoutes.SADAD.DASHBOARD);

  const onInitiatePayment = async () => {
    try {
      setSubmittingBill(true);
      API.setHeaderData({ xPaymentSignature });
      const response = await API.API_Calls.SADADv2.InitiSadadBulkPayment({
        walletNumber: userWallets[0].id,
        payments: SadadUtils.GetValidatePaymentsReq(bills),
        poiNumber: poiNumber,
        poiType: Util.Functions.GetIDType(poiNumber),
      });
      if (response.withError === true) {
        throw response;
      }
      navigation.navigate(PrivateRoutes.SADAD.SUCCESS, {bills});
    } catch (e: any) {
      console.error({onInitiatePaymentError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      navigation.goBack();
    } finally {
      API.setHeaderData({ xPaymentSignature: undefined });
      setSubmittingBill(false);
    }
  };

  const OTPParams = useMemo(() => {
    return {
      sourceWalletNumber: userWallets[0].id,
      AMOUNT: Util.Functions.MoneyFormat(totalAmount).toString(),
      DATE_TIME: moment(new Date())
        .locale('en')
        .format('YYYY-MM-DD hh:mm:ss')
        .toString(),
    };
  }, [totalAmount, userWallets]);

  return {
    submittingBill,
    OTPParams,
    onInitiatePayment,
  };
};
