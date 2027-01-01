import {useNavigation, useRoute} from '@react-navigation/native';
import {useCallback} from 'react';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {useMoneyRequestContext} from '../../context';

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const {resetMoneyRequestData} = useMoneyRequestContext();
  const isFamilyFlow = route?.params?.flowType === 'family';

  // Navigate to money request dashboard and reset data
  const handleDone = useCallback(() => {
    resetMoneyRequestData();
    if (isFamilyFlow) {
      // Family flow: dismiss the whole MoneyRequestRoutes stack
      // and go back to the dashboard where the request was initiated
      navigation.navigate(PRV_Routes.DASHBOARD.DASHBOARD);
    } else {
      // Navigate to money request dashboard
      navigation.navigate(PRV_Routes.MONEY_REQUEST.DASHBOARD);
    }
  }, [navigation, resetMoneyRequestData, isFamilyFlow]);

  return {
    handleDone,
    isFamilyFlow,
  };
};

export default useController;
