import { useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/core';
import type {
  NavigationProp,
  ParamListBase,
  RouteProp,
} from '@react-navigation/core';
import { useSelector } from 'react-redux';
import { getUserIsAddressFilled } from 'src/redux/redux.selectors/UserDetails/userAddress.selector';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { VCashRoutesList } from '../../routes/keys';
import type { VCashStackParamList } from '../../routes/types';
import VCashUtils from '../../utils';
import { useJourneyOverview } from '../../hooks/useJourneyOverview';

const useController = () => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const isAddressFilled = useSelector(getUserIsAddressFilled);
  const route =
    useRoute<
      RouteProp<VCashStackParamList, typeof VCashRoutesList.PROGRESS_DETAILS>
    >();
  const { serviceId } = route.params;
  const { data, loading, refreshing, errorProps, refresh } =
    useJourneyOverview();

  const service = useMemo(
    () => data?.services.find((item) => item.id === serviceId),
    [serviceId, data?.services]
  );

  const { milestoneRows, nextMilestone } = useMemo(
    () => VCashUtils.GetMilestones(service?.milestones),
    [service?.milestones]
  );

  const amount = useMemo(() => service?.amount, [service?.amount]);

  const progress = useMemo(
    () =>
      VCashUtils.GetProgress(
        service?.currentMilestoneOrder || 0,
        service?.progressSegments
      ),
    [service?.currentMilestoneOrder, service?.progressSegments]
  );

  const headerLabel = useMemo(() => {
    const configuration = VCashUtils.GetService(serviceId);
    return configuration ? { key: configuration.labelKey } : undefined;
  }, [serviceId]);

  const requiresNationalAddress = useMemo(
    () =>
      !!VCashUtils.GetService(serviceId)?.requiresNationalAddress &&
      !isAddressFilled,
    [serviceId, isAddressFilled]
  );

  const makeTransfer = useCallback(() => {
    const destination = VCashUtils.GetService(serviceId)?.destination;
    if (!destination) {
      return;
    }
    const { name, params } = destination;
    if (
      name === PrivateRoutes.DASHBOARD.DASHBOARD &&
      params &&
      params.screen === PrivateRoutes.MAIN_TABS.TRANSFER &&
      params.params !== null &&
      typeof params.params === 'object'
    ) {
      navigation.navigate(
        name,
        { ...params, params: { ...params.params, refreshKey: Date.now() } },
        { pop: true }
      );
      return;
    }
    navigation.navigate(name, params);
  }, [navigation, serviceId]);

  const showDeadline = useMemo(
    () => (service?.daysLeft ?? 0) > 0,
    [service?.daysLeft]
  );

  const screenErrorProps = useMemo(
    () =>
      errorProps ??
      (data && !service
        ? {
            titleLabel: { key: '400' },
            cta: { label: { key: 'TryAgain.Button' }, onPress: refresh },
          }
        : undefined),
    [errorProps, data, service, refresh]
  );

  return {
    service,
    milestoneRows,
    nextMilestone,
    progress,
    amount,
    headerLabel,
    makeTransfer,
    requiresNationalAddress,
    showDeadline,
    loading,
    refreshing,
    errorProps: screenErrorProps,
    refresh,
  };
};

export default useController;
