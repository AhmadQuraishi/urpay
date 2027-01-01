import {useNavigation} from '@react-navigation/core';
import {useCallback} from 'react';
import { useFamilyMember } from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useController = () => {
  const navigation = useNavigation<any>();
  const {dispatch} = useFamilyMember();

  const navToTopUpDetails = useCallback((amount: number) => {
    dispatch({
      type: 'AUTO_TOPUP',
      payload: {
        amount: amount,
      },
    });

    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.AUTO_TOPUP_DETAILS);
  }, [dispatch, navigation]);

  return {
    navToTopUpDetails,
  };
};

export default useController;
