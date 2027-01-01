import {useCallback} from 'react';

import {useNavigation} from '@react-navigation/core';

import {HOIBillsNavigationProp} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export const useHOIBillsSuccessController = () => {
  const navigation = useNavigation<HOIBillsNavigationProp>();

  const onNavigateDashboard = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  }, [navigation]);

  return {
    onNavigateDashboard,
  };
};
