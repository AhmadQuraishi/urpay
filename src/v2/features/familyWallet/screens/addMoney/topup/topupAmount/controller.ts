import {useNavigation, useRoute} from '@react-navigation/core';
import {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {TOPUP} from 'src/v2/features/familyWallet/routes/context/familyConstants';
import {useFamilyMember} from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import {FamilyMember} from 'src/v2/features/familyWallet/types/familyMember';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';

const useController = () => {
  const navigation = useNavigation<any>();
  const routes: any = useRoute();
  const [isLoading, setIsLoading] = useState(false);
  const {
    dispatch,
    data: {topup},
  } = useFamilyMember();
  const handleDispatch = useDispatch();

  const member: FamilyMember | undefined =
    routes.params?.payload ?? topup?.userDetails;

  const wallet = useSelector(getUserWallets);
  const kidWallet = member?.wallets?.[0]?.walletNumber ?? '';

  const navToTopUpDetails = useCallback(async (amount: number) => {
    try {
      setIsLoading(true);
      const response = await API.API_Calls.Family.familyTopupValidate({
        value: amount,
        currency: 'SAR',
        familyHeadWalletNumber: wallet[0]?.id,
        familyMemberWalletNumber: kidWallet,
        transactionRequestType: 'FAMILY_TOPUP',
      });
      if (response.withError === true) {
        return handleDispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      } else {
        dispatch({
          type: TOPUP,
          payload: {
            userDetails: member,
            topupDetails: {
              topupAmount: amount,
            },
          },
        });
        navigation.navigate(PrivateRoutes.FAMILY_ROUTES.TOPUP_DETAILS);
      }
    } catch (e: any) {
      handleDispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoading(false);
    }
  }, [member, wallet]);

  return {
    navToTopUpDetails,
    isLoading,
  };
};

export default useController;
