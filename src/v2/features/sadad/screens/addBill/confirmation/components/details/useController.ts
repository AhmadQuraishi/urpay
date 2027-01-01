import {useMemo} from 'react';
import {RouteProp, useRoute} from '@react-navigation/native';

import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

export const useBillDetailsController = () => {
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadAddBillConfirmation'>>();

  const {bill, provider} = route.params;
  const {billAmount} = bill || {};

  const amountData = useMemo(() => {
    return [
      {
        title: {key: 'neoC&P.AAmCC.Label2'},
        amount: billAmount,
      },
    ];
  }, [billAmount]);

  return {
    bill,
    provider,
    amountData,
  };
};
