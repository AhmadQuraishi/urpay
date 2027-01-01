import {Ref, useCallback, useImperativeHandle} from 'react';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';

import {TabRef} from 'src/v2/features/sadad/screens/payments/types';
import {useFetchViolations} from 'src/v2/features/sadadMOI/hooks/useFetchViolations';
import {
  MOI_BILLERS,
  MOI_MODES,
  MOI_SERVICES,
} from 'src/v2/features/sadadMOI/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {getUserPoiNumber} from 'src/redux/redux.selectors';

import {usePaymentsContext} from 'src/v2/features/sadad/screens/payments/context';

export const useTrafficViolationsController = (ref: Ref<TabRef>) => {
  const userPOINumber = useSelector(getUserPoiNumber);
  const navigation = useNavigation<any>();

  const {search} = usePaymentsContext();

  const {
    data,
    feeDetails,
    loading,
    services,
    categories,
    violatorIDFields,
    fetchViolations,
  } = useFetchViolations(userPOINumber, MOI_MODES.PAYMENT, search, false);

  useImperativeHandle(ref, () => ({
    refresh: () => fetchViolations(true),
  }));

  const onPayForOthers = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD_MOI.STACK, {
      screen: PrivateRoutes.SADAD_MOI.FORM,
      params: {
        isTrafficViolationFlow: true,
        services,
        mode: MOI_MODES.PAYMENT,
        biller: categories?.find(
          (biller) => biller.billerId === MOI_BILLERS.TRAFFIC_VIOLATION
        )!,
        service: services?.find(
          (service) => service.serviceId === MOI_SERVICES.VIOLATOR_ID
        )!,
        fields: violatorIDFields,
      },
    });
  }, [categories, navigation, services, violatorIDFields]);

  const onPayAll = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD_MOI.STACK, {
      screen: PrivateRoutes.SADAD_MOI.VIOLATIONS,
      params: {
        violatorId: userPOINumber,
      },
    });
  }, [navigation, userPOINumber]);

  const onPaySingle = useCallback(
    (id: string) => {
      navigation.navigate(PrivateRoutes.SADAD_MOI.STACK, {
        screen: PrivateRoutes.SADAD_MOI.VIOLATIONS,
        params: {
          violatorId: userPOINumber,
          violationNumber: id,
        },
      });
    },
    [navigation, userPOINumber]
  );

  return {
    data,
    loading,
    feeDetails,
    onPayAll,
    onPaySingle,
    onPayForOthers,
  };
};
