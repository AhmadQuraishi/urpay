import {useNavigation} from '@react-navigation/native';
import {useCallback, useRef} from 'react';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {MoneyRequestOptionsSheetRef} from '../components';
import {useMoneyRequestContext} from '../context';

export const useMoneyRequestEntry = () => {
  const navigation = useNavigation<any>();
  const {resetMoneyRequestData} = useMoneyRequestContext();

  const moneyRequestSheetRef = useRef<MoneyRequestOptionsSheetRef>(null);

  const openMoneyRequestSheet = useCallback(() => {
    navigation.navigate(PrivateRoutes.MONEY_REQUEST.DASHBOARD, {
      openSheet: true,
    });
  }, [navigation]);

  const handleMoneyRequestDashboard = useCallback(() => {
    resetMoneyRequestData();
    navigation.navigate(PrivateRoutes.MONEY_REQUEST.CONTACT_SELECTION);
  }, [navigation, resetMoneyRequestData]);

  const handleMoneyRequestQRCode = useCallback(() => {
    resetMoneyRequestData();
    navigation.navigate(PrivateRoutes.MONEY_REQUEST.ENTER_AMOUNT, {
      flowType: 'qr',
    });
  }, [navigation, resetMoneyRequestData]);

  return {
    moneyRequestSheetRef,
    openMoneyRequestSheet,
    handleMoneyRequestDashboard,
    handleMoneyRequestQRCode,
  };
};
