import {useCallback} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import {RouteProp} from '@react-navigation/native';

import {
  MOINavigationProp,
  MOIStackParamList,
} from 'src/v2/features/sadadMOI/routes/types';
import {MOI_MODES, MOI_SERVICES} from 'src/v2/features/sadadMOI/util';

export const useMOISuccessController = () => {
  const navigation = useNavigation<MOINavigationProp>();
  const route = useRoute<RouteProp<MOIStackParamList, 'SadadMOISuccess'>>();

  const onPressDone = useCallback(() => {
    navigation.popToTop();
    navigation.goBack();
  }, [navigation]);

  const {mode, service} = route.params || {};
  const isViolationService =
    service.serviceId === MOI_SERVICES.VIOLATOR_ID ||
    service.serviceId === MOI_SERVICES.VIOLATION_ID;

  return {
    onPressDone,
    description:
      mode === MOI_MODES.REFUND
        ? 'neoC&P.GOVComf.SuccessMsg1'
        : isViolationService
          ? 'neoC&P.TraffVioC.SuccessMsg1'
          : 'neoC&P.AAmCC.SuccessMsg1',
  };
};
