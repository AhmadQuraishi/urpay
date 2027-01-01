import { useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/core';
import type { StackNavigationProp } from '@react-navigation/stack';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import type { VCashStackParamList } from '../../routes/types';
import type { VCashServiceIDType } from '../../types';
import { useJourneyOverview } from '../../hooks/useJourneyOverview';

const useController = () => {
  const navigation = useNavigation<StackNavigationProp<VCashStackParamList>>();
  const { data, loading, refreshing, errorProps, refresh } =
    useJourneyOverview();
  const services = useMemo(() => data?.services ?? [], [data?.services]);
  const totalBalance = useMemo(
    () => data?.totalBalance,
    [data?.totalBalance]
  );
  const openRules = useCallback(() => {
    navigation.navigate(PrivateRoutes.V_CASH.RULES);
  }, [navigation]);

  const openProgress = useCallback(
    (serviceId: VCashServiceIDType) => {
      navigation.navigate(PrivateRoutes.V_CASH.PROGRESS_DETAILS, {
        serviceId,
      });
    },
    [navigation]
  );

  return {
    services,
    totalBalance,
    openRules,
    openProgress,
    loading,
    refreshing,
    errorProps,
    refresh,
  };
};

export default useController;
