import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {useCallback} from 'react';
import {
  PremiumNavigationProp,
  PremiumStackParamList,
} from 'src/v2/features/premium/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export const useSetPinController = () => {
  const navigation = useNavigation<PremiumNavigationProp>();
  const route = useRoute<RouteProp<PremiumStackParamList, 'PremiumSetPin'>>();

  const onSubmit = useCallback(
    (pin: string) => {
      navigation.navigate(PrivateRoutes.PREMIUM.CONFIRM_PIN, {
        ...route.params,
        pin,
      });
    },
    [navigation, route.params]
  );

  return {
    onSubmit,
  };
};
