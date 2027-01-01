import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {useDispatch, useSelector} from 'react-redux';
import {RouteProp, useRoute} from '@react-navigation/native';
import {useNavigation} from '@react-navigation/core';
import {usePreloadAd} from 'src/v2/features/advertisements/hooks/useAdController';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import SadadUtils from 'src/v2/features/sadad/util';
import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import {useMemo, useState} from 'react';
import {Util} from 'src/util';
import moment from 'moment';
import {getUserWallets} from 'src/redux/redux.selectors';

export const useController = () => {
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadBillScheduleOTP'>>();

  const userWallets = useSelector(getUserWallets);

  usePreloadAd(PrivateRoutes.SADAD.SCHEDULE.CONFIG);

  const {maximumAmount, paymentId} = route.params || {};

  const OTPParams = useMemo(() => {
    return {
      sourceWalletNumber: userWallets[0].id,
      AMOUNT: Util.Functions.MoneyFormat(maximumAmount).toString(),
      DATE_TIME: moment(new Date())
        .locale('en')
        .format('YYYY-MM-DD hh:mm:ss')
        .toString(),
    };
  }, [maximumAmount, userWallets]);

  const onExecute = async () => {
    try {
      setLoading(true);
      let response: any;
      if (paymentId) {
        response = await API.API_Calls.SADADv2.UpdateBillScheduled({
          ...SadadUtils.GetScheduleAPIParams(route.params),
          scheduledPaymentId: paymentId,
        });
      } else {
        response = await API.API_Calls.SADADv2.ScheduleSadadBill(
          SadadUtils.GetScheduleAPIParams(route.params)
        );
      }
      if (response.withError) {
        throw response;
      }
      if (paymentId) {
        navigation.pop(3);
      } else {
        navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.SUCCESS, route.params);
      }
    } catch (e: any) {
      navigation.goBack();
      console.error({getBillsError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    OTPParams,
    onExecute,
  };
};
