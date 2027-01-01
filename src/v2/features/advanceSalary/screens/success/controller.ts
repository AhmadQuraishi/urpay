import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useRoute} from '@react-navigation/native';
import AdvanceSalaryUtils from '../../utils/functions';

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const amount: number | string = route?.params?.amount ?? 0;

  const onDone = useCallback(() => {
    AdvanceSalaryUtils.resetToRequests(navigation);
  }, [navigation]);

  return {amount, onDone};
};

export default useController;
