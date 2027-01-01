import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/core';

import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {useExtraLivesForEdiyaGame2025} from 'src/features/eidAlFitrGame2025/hooks/useEarnExtraLivesForEdiyaGame2025';
import {RouteProp, useRoute} from '@react-navigation/native';

export const useSadadSuccessController = () => {
  const {onSuccessCompleted} = useExtraLivesForEdiyaGame2025(
    PrivateRoutes.SADAD.SUCCESS
  );

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadBillSuccess'>>();
  const {bills} = route.params || {};

  const onPressDone = useCallback(() => {
    navigation.popToTop();
    navigation.goBack();
    onSuccessCompleted();
  }, [navigation, onSuccessCompleted]);

  return {
    bills,
    onPressDone,
  };
};
