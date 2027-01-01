import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { useTravelINSFlow } from 'src/v2/features/travelINS/routes/context';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import type { TravelINSNavProp } from 'src/v2/features/travelINS/routes/types';

const useTravelINSOTPController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<TravelINSNavProp>();
  const userWallets = useSelector(getUserWallets);
  const { policyId } = useTravelINSFlow();
  const walletNumber = userWallets?.[0]?.id ?? '';

  const onCompleteOTP = useCallback(async () => {
    try {
      const response = await API.API_Calls.TravelINS.generatePolicy(policyId, {
        action: 'GeneratePolicy',
        walletNumber,
      });

      if (response.withError) {
        throw response;
      }

      navigation.navigate(PrivateRoutes.TRAVEL_INS.SUCCESS, {
        policyId: response.body?.policyId,
        externalPolicyId: response.body?.externalPolicyId,
      });
    } catch (error: any) {
      dispatch(
        SetToast(API.getErrorMessage(error?.errorCode, error), 'danger')
      );
    }
  }, [policyId, dispatch, navigation, walletNumber]);

  return {
    onCompleteOTP,
  };
};

export default useTravelINSOTPController;
