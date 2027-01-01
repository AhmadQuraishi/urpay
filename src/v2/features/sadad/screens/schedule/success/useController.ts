import {useCallback, useMemo} from 'react';
import {useNavigation} from '@react-navigation/core';

import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import {RouteProp, useRoute} from '@react-navigation/native';
import {SCHEDULE_FR} from 'src/v2/features/sadad/components/scheduleFields';
import moment from 'moment/moment';

export const useSadadSuccessController = () => {
  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<
      RouteProp<SadadBillsStackParamList, 'SadadBillScheduleConfirmation'>
    >();

  const {bill, frequencyInfo} = route.params || {};

  const description = useMemo(() => {
    if (frequencyInfo.frequency === SCHEDULE_FR.ONCE) {
      return {
        key: 'neoC&P.AdBill.SuccessMsg3',
        interpolationMap: {
          value1: bill.alias,
          value2: moment(frequencyInfo.executionDate).format('DD/MM/YYYY'),
        },
      };
    }
    return {
      key: 'neoC&P.AdBill.SuccessMsg4',
      interpolationMap: {
        value1: bill.alias,
        value2: moment(frequencyInfo.startDate)
          .date(Number(frequencyInfo.executionDay))
          .format('DD/MM/YYYY'),
        value3: moment(frequencyInfo.endDate)
          .date(Number(frequencyInfo.executionDay))
          .format('DD/MM/YYYY'),
      },
    };
  }, [bill.alias, frequencyInfo]);

  const onPressDone = useCallback(() => {
    navigation.popToTop();
    navigation.goBack();
  }, [navigation]);

  return {
    description,
    onPressDone,
  };
};
