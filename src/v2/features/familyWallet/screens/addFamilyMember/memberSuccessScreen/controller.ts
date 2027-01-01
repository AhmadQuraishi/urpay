import {useCallback, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {StackActions} from '@react-navigation/native';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import {useFamilyMember} from '../../../routes/context/familyMemberContext';

const useController = () => {
  const navigation = useNavigation<any>();
  const {checkFamily} = useCheckFamily();
  const {resetData} = useFamilyMember();
  const [loading, setLoading] = useState(false);

  const onPressDone = useCallback(async () => {
    try {
      setLoading(true);
      await checkFamily();
      resetData();
      navigation.dispatch(StackActions.popToTop());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [checkFamily, resetData, navigation]);

  const onPressCompleteKyc = useCallback(async () => {
    try {
      setLoading(true);
      await checkFamily();
      navigation.navigate(PrivateRoutes.FAMILY_ROUTES.MEMBER_KYC);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [checkFamily, navigation]);

  return {
    onPressDone,
    onPressCompleteKyc,
    loading,
  };
};

export default useController;
