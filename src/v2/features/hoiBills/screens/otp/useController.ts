import {useCallback, useMemo, useState} from 'react';

import {RouteProp, useNavigation, useRoute} from '@react-navigation/core';
import moment from 'moment/moment';
import {useDispatch, useSelector} from 'react-redux';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {getUserWallets} from 'src/redux/redux.selectors';
import {Util} from 'src/util';
import {
  HOIBillsNavigationProp,
  HOIBillsStackParamList,
} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export const useHOIBillsOTPController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<HOIBillsNavigationProp>();
  const route =
    useRoute<
      RouteProp<HOIBillsStackParamList, typeof PrivateRoutes.HOI_BILLS.OTP>
    >();
  const userWallets: any[] = useSelector(getUserWallets);
  const walletNumber = userWallets?.[0]?.id;
  const {executePayload, accountInquiry} = route.params;

  const [executing, setExecuting] = useState(false);

  const params = useMemo(
    () => ({
      sourceWalletNumber: walletNumber,
      AMOUNT: Util.Functions.MoneyFormat(
        executePayload?.totalLocalAmountDue?.value || 0
      ).toString(),
      DATE_TIME: moment(new Date())
        .locale('en')
        .format('YYYY-MM-DD hh:mm:ss')
        .toString(),
    }),
    [executePayload?.totalLocalAmountDue?.value, walletNumber]
  );

  const onCompleteOTP = useCallback(async () => {
    try {
      setExecuting(true);
      const {totalLocalAmountDue, ...params} = executePayload || {};
      const response =
        await API.API_Calls.HOIBillsV2.hoiUtilityTransactionExecute({
          ...params,
          walletNumber,
        });
      if (response.withError) {
        throw response;
      }
      navigation.navigate(PrivateRoutes.HOI_BILLS.SUCCESS, {accountInquiry});
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      navigation.goBack();
    } finally {
      setExecuting(false);
    }
  }, [accountInquiry, dispatch, executePayload, navigation, walletNumber]);

  return {
    executing,
    params,
    onCompleteOTP,
  };
};
