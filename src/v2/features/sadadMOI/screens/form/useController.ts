import {useCallback, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {
  MOINavigationProp,
  MOIStackParamList,
} from 'src/v2/features/sadadMOI/routes/types';
import MOIUtils, {
  MOI_BILLERS,
  MOI_SERVICES,
} from 'src/v2/features/sadadMOI/util';
import {MOIFormValuesT} from 'src/v2/features/sadadMOI/util/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export const useMOIFormController = () => {
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation<MOINavigationProp>();
  const route = useRoute<RouteProp<MOIStackParamList, 'SadadMOIForm'>>();
  const {mode, service, biller, fields, isTrafficViolationFlow} =
    route.params || {};

  const autoFillFieldId = MOIUtils.GetAutoFillFieldId(fields);

  const onSubmit = useCallback(
    async (values: MOIFormValuesT) => {
      if (
        values.category?.billerId === MOI_BILLERS.TRAFFIC_VIOLATION &&
        values.service?.serviceId === MOI_SERVICES.VIOLATOR_ID
      ) {
        navigation.navigate(PrivateRoutes.SADAD_MOI.VIOLATIONS, {
          violatorId: values['114'] as string,
          ...route.params,
        });
      } else {
        setLoading(true);
        await MOIUtils.GetMOIFee({
          mode,
          fields,
          formValues: values,
        });
        setLoading(false);
      }
    },
    [fields, mode, navigation, route.params]
  );

  return {
    loading,
    fields,
    service,
    biller,
    autoFillFieldId,
    onSubmit,
    isTrafficViolationFlow,
  };
};
