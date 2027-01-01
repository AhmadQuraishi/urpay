import { useNavigation } from '@react-navigation/core';
import { useEffect } from 'react';
import { DeviceEventEmitter } from 'react-native';
import { useSelector } from 'react-redux';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { getUserIsIdExpired } from 'urpay/redux/redux.selectors';
import AppContext from 'urpay/utils/AppContext';


const MONEY_REQUESTS = 'shouldOpenRequestMoney';
const useController = () => {
  const navigation = useNavigation<any>();
  const isUserIdExpired = useSelector(getUserIsIdExpired);
  const isKid = AppContext.isKidMode();

  const openPayModalMain = () => {

    if (isUserIdExpired) {
      navigation.navigate(PrivateRoutes.DASHBOARD.UPDATE_EXPIRED_ID_KYC);
    } else if (isKid) {
      navigation.navigate(PrivateRoutes.MONEY_REQUEST.DASHBOARD, {
        flowType: 'family',
      });
    } else {
      navigation.navigate(
        PrivateRoutes.TOPUP.TOPUP,
        PrivateRoutes.TOPUP.TOPUP_LANDING
      );
    }

  };

  const navigateToTransfers = () => {
    navigation.navigate(PrivateRoutes.MAIN_TABS.TRANSFER);
  };

  const navigateToTransations = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.AllTransactionList);
  };

  useEffect(() => {
    const openRequestMoney = DeviceEventEmitter.addListener(
      MONEY_REQUESTS,
      () => {
        openPayModalMain();
      }
    );
    return () => {
      openRequestMoney.remove();
    };
  }, []);

  return {
    openPayModalMain,
    navigateToTransfers,
    navigateToTransations,
    isKid,
  };
};

export default useController;
