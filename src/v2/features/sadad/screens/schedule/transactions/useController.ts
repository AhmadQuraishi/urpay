import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';
import {RouteProp, useRoute} from '@react-navigation/native';
import {useScheduledTransactionsData} from 'src/v2/features/sadad/hooks/useScheduledTransactionsData';

export const useScheduleTransactions = () => {
  const route =
    useRoute<
      RouteProp<SadadBillsStackParamList, 'SadadScheduleTransactions'>
    >();

  const {config} = route.params || {};

  const transactionsData = useScheduledTransactionsData(config, 50);

  return {
    transactionsData,
  };
};
