import {useMemo, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {RadioOption} from 'src/v2/components/organisms/radioGroup';
import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export const useSadadAmountController = () => {
  const [value, setValue] = useState('');

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadSelectAmount'>>();

  const {bill, provider} = route.params || {};

  const {paymentAllowedValues} = bill;

  const options: RadioOption[] = useMemo(() => {
    if (paymentAllowedValues) {
      return paymentAllowedValues.split(',')?.map(
        (amount) =>
          ({
            // label: String(amount),
            value: String(amount),
            amount: {
              amount: String(amount),
            },
          }) as RadioOption
      );
    }
    return [];
  }, [paymentAllowedValues]);

  const onPressNext = () => {
    navigation.navigate(PrivateRoutes.SADAD.PAY_CONFIRMATION, {
      bills: [{...bill, billEntered: value, provider}],
    });
  };

  return {
    value,
    setValue,
    options,
    onPressNext,
  };
};
