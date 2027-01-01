import {useCallback, useMemo} from 'react';
import {useNavigation} from '@react-navigation/core';
import {markDashboardOnboardingSeen} from '../../hooks/useDashboardOnboardingGate';
import {OpenBankingRouteNames} from '../../routes/list';

export const useController = () => {
  const navigation = useNavigation<any>();

  const labels = useMemo(
    () => [
      {key: 'OB.Onboarding2.Label1'},
      {key: 'OB.Onboarding2.Label2'},
      {key: 'OB.Onboarding2.Label3'},
      {key: 'OB.Onboarding2.Label4'},
    ],
    []
  );

  const onBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onGetStarted = useCallback(() => {
    markDashboardOnboardingSeen();
    navigation.navigate(OpenBankingRouteNames.CONNECTED_SERVICES);
  }, [navigation]);

  return {labels, onBack, onGetStarted};
};
