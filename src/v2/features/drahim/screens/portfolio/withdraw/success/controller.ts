import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

// Per explicit confirmation, the portfolio-performance screen (with its
// "Withdrawal Request Status" tracker) is the last screen of this flow —
// Done lands there instead of resetting to the portfolio list.
const useWithdrawSuccessController = () => {
  const navigation = useNavigation<any>();

  const handleDone = useCallback(() => {
    navigation.popTo(PrivateRoutes.DRAHIM.PORTFOLIO_PERFORMANCE);
  }, [navigation]);

  return { handleDone };
};

export default useWithdrawSuccessController;
