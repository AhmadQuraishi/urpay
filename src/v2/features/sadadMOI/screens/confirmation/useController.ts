import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {
  MOINavigationProp,
  MOIStackParamList,
} from 'src/v2/features/sadadMOI/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useMOIConfirmationController = () => {
  const navigation = useNavigation<MOINavigationProp>();
  const route =
    useRoute<RouteProp<MOIStackParamList, 'SadadMOIConfirmation'>>();

  const {fields, formValues, mode, feeDetails, paymentsList} =
    route.params || {};

  const onConfirm = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD_MOI.OTP, {
      detailsData: feeDetails,
      mode,
      formValues,
      fields,
      paymentsList,
    });
  }, [feeDetails, fields, formValues, mode, navigation, paymentsList]);

  return {
    total: feeDetails?.TotalAmount,
    onConfirm,
  };
};
export default useMOIConfirmationController;
