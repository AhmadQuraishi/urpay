import {useCallback} from 'react';
import {StackActions, useNavigation} from '@react-navigation/core';
import {useFamilyMember} from '../../../routes/context/familyMemberContext';

const useController = () => {
  const navigation = useNavigation<any>();
  const {resetData} = useFamilyMember();

  const onDone = useCallback(() => {
    // resetData();
    navigation.pop(5)
  }, [navigation, resetData]);

  return {
    onDone,
  };
};

export default useController;