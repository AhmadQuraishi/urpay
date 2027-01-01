import {useCallback, useMemo} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import {RouteProp} from '@react-navigation/native';

import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import SadadUtils from 'src/v2/features/sadad/util';

export const useAddBillSuccessController = () => {
  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadAddBillSuccess'>>();

  const {bill, provider} = route.params || {};

  const onPayNow = useCallback(
    (cb) => {
      navigation.popToTop();
      cb();
    },
    [navigation]
  );

  const onPayLater = useCallback(() => {
    navigation.popToTop();
    navigation.goBack();
  }, [navigation]);

  const buttons = useMemo(() => {
    const payBillAction = SadadUtils.PayBillAction(bill, provider);
    if (payBillAction) {
      return {
        secondaryButton: {
          label: {key: 'PayLater.Button'},
          onPress: onPayLater,
        },
        primaryButton: {
          label: {key: 'PayNow.Button'},
          onCustomPress: () => onPayNow(payBillAction),
        },
      };
    }
    return {
      primaryButton: {
        label: {key: 'General.Done'},
        onCustomPress: onPayLater,
      },
    };
  }, []);

  return {
    bill,
    buttons,
  };
};
