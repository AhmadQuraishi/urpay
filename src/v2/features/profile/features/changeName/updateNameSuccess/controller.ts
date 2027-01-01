import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/core';

const useController = () => {
  const navigation = useNavigation<any>();

  const onDone = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return {
    onDone,
  };
};

export default useController;
