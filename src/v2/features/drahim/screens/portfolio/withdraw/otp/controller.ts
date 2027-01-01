import { useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import uuid from 'react-native-uuid';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserVirtualIBAN } from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils/index';
import API from 'src/api';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useCreationContext } from '../../../kyc/context/creationContext';

const useWithdrawVerificationController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const route = useRoute<any>();
  const amount = Number(route.params?.amount) || 0;
  const accountId: string = route.params?.accountId ?? '';
  const isFullWithdraw = Boolean(route.params?.isFullWithdraw);
  const requiresNafathForWithdrawal = Boolean(route.params?.requiresNafathForWithdrawal);
  const iban = useSelector(getUserVirtualIBAN) ?? '';
  const { userStatus } = useCreationContext();
  const consumerDetails = userStatus?.consumerDetails;
  const beneficiaryName =
    consumerDetails?.nameEn?.fullName || consumerDetails?.nameAr?.fullName || '';

  const data = useMemo(
    () => ({ purpose: Util.Constants.OTP_GENERATION_PURPOSE.DRAHIM_ACCOUNT_WITHDRAWAL }),
    []
  );

  const givenId = useMemo(() => String(uuid.v4()), []);

  const onCompleteOTP = useCallback(async () => {
    if (requiresNafathForWithdrawal) {
      navigation.navigate(PrivateRoutes.DRAHIM.WITHDRAW_NAFATH, {
        accountId,
        amount,
        isFullWithdraw,
        beneficiaryName,
      });
      return;
    }

    try {
      const response = await API.API_Calls.Drahim.withdrawFromAccount(accountId, {
        is_full_withdraw: isFullWithdraw,
        amount,
        iban,
        beneficiary_name: beneficiaryName,
        given_id: givenId,
      });

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        navigation.goBack();
        return;
      }

      navigation.navigate(PrivateRoutes.DRAHIM.WITHDRAW_SUCCESS, {
        amount,
        withdrawalResult: response.body,
      });
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      navigation.goBack();
    }
  }, [navigation, dispatch, accountId, isFullWithdraw, amount, iban, beneficiaryName, requiresNafathForWithdrawal, givenId]);

  return { data, onCompleteOTP };
};

export default useWithdrawVerificationController;
