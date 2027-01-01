// @flow

import {useCallback, useEffect, useRef, useState} from 'react';
import {DeviceEventEmitter} from 'react-native';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {
  getUserAvailableBalance,
  getUserConsumerStatus,
} from 'urpay/redux/redux.selectors';
import AppContext from 'urpay/utils/AppContext';
import {Util} from 'urpay/utils/index';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const SECURE_BALANCE = 'secure_balance';

const useController = () => {
  const [showBalance, setShowBalance] = useState(false);
  const modalRef = useRef<any>();
  const navigation = useNavigation<any>();

  const availableBalance = useSelector(getUserAvailableBalance);
  const consumerStatus = useSelector(getUserConsumerStatus);

  const toggleBalanceVisibility = () => {
    setShowBalance(!showBalance);
    AppContext.put(SECURE_BALANCE, !showBalance, true);
  };

  useEffect(() => {
    const balanceStatus = AppContext.get(SECURE_BALANCE, true) ?? false;
    setShowBalance(balanceStatus);
  }, []);

  const onPressTopup = () => {
    modalRef?.current?.close();
    // a non-ACTIVE consumer (e.g. BLOCKED) can't top up — send them to
    // re-verify instead, matching old accountBalance.js's addMoney guard.
    // Kid mode uses a different route (MultiStepKyc), matching old
    // kidDashboard/accountBalance.js's addMoney guard
    if (consumerStatus !== Util.Constants.USER_STATUS.ACTIVE) {
      navigation.navigate(
        AppContext.isKidMode()
          ? PrivateRoutes.DASHBOARD.MultiStepKyc
          : PrivateRoutes.DASHBOARD.MultiStepVerifications
      );
      return;
    }
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
  };

  const navToVCash = useCallback(() => {
    navigation.navigate(PrivateRoutes.V_CASH.ROOT, {
      screen: PrivateRoutes.V_CASH.DASHBOARD,
    });
  }, [navigation]);

  return {
    showBalance,
    availableBalance,
    modalRef,
    toggleBalanceVisibility,
    onPressTopup,
    navToVCash,
  };
};

export default useController;
