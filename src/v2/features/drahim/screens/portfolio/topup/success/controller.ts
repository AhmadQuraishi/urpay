import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

const useTopupSuccessController = () => {
  const navigation = useNavigation<any>();

  const handleDone = useCallback(() => {
    navigation.popTo(PrivateRoutes.DRAHIM.PORTFOLIO_PERFORMANCE);
  }, [navigation]);

  return { handleDone };
};

export default useTopupSuccessController;
