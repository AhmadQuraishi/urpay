import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/core';

import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export const useAmountInfoController = () => {
  const navigation = useNavigation<any>();

  const onMOIClick = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD_MOI.STACK, {
      screen: PrivateRoutes.SADAD_MOI.MODES,
    });
  }, [navigation]);

  return {onMOIClick};
};
