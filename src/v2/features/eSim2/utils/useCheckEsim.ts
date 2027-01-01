import { useCallback, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { Util } from 'src/util';
import ESimAPI from '../api';

/**
 * Hook to check for existing E-Sim orders and navigate accordingly
 * - If no orders exist: Navigate to E-Sim Dashboard
 * - If orders exist: Navigate to E-Sim Orders list
 */
const useCheckEsim = () => {
  const navigation = useNavigation<any>();
  const [isLoading, setIsLoading] = useState(false);

  const checkEsim = useCallback(async () => {
    setIsLoading(true);
    try {
      const types = Util.Constants.TRANSACTION_REQUEST_TYPES;
      const eSimOrdersList = await ESimAPI.getTransactionsList({
        limit: 10,
        offset: 0,
        transactionRequestType: types.ESIM,
      });

      if (eSimOrdersList?.transactionsCount === 0) {
        // No orders - navigate to dashboard to start new purchase
        navigation.navigate(PrivateRoutes.ESIM2.ESIM, {
          screen: PrivateRoutes.ESIM2.DASHBOARD,
        });
      } else {
        // Has orders - navigate to orders list
        //  navigation.navigate(PrivateRoutes.ESIM.ESIM, {
        //   screen: PrivateRoutes.ESIM.DASHBOARD,
        // });

        navigation.navigate(PrivateRoutes.ESIM2.ESIM, {
          screen: PrivateRoutes.ESIM2.ORDERS,
          params: {
            ordersList: eSimOrdersList || [],
            listCount: eSimOrdersList?.transactionsCount,
          },
        });
      }
    } finally {
      setIsLoading(false);
    }
  }, [navigation]);

  return { checkEsim, isLoading };
};

export default useCheckEsim;

