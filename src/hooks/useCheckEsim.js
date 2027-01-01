import {useCallback, useState} from 'react';
import {useNavigation} from '@react-navigation/native';

const useCheckEsim = () => {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);

  const checkEsim = useCallback(async () => {
  }, [navigation]);

  return {checkEsim, isLoading};
};

export default useCheckEsim;
