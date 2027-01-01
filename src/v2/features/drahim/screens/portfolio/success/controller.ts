import { useCallback } from 'react';
import { useNavigation, StackActions } from '@react-navigation/native';
import { PrivateRoutes } from '../../../../../routes/RoutesList';

const usePortfolioSuccessController = () => {
  const navigation = useNavigation<any>();

  const handleDone = useCallback(() => {
    navigation.reset({
      index: 0,
      routes: [{ name: PrivateRoutes.DRAHIM.MAIN_PROFILE }],
    });
  }, [navigation]);

  return { handleDone };
};

export default usePortfolioSuccessController;
