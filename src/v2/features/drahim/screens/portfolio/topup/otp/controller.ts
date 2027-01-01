import { useCallback, useMemo } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils';
import API from 'src/api';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useCreationContext } from '../../../kyc/context/creationContext';
import { DRAHIM_TRANSFER } from '../../../../api/constants';

const useTopupVerificationController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const route = useRoute<any>();
  const amount = Number(route.params?.amount) || 0;
  const wallets = useSelector(getUserWallets);
  const sourceWalletNumber = wallets?.[0]?.id ?? '';
  const { userStatus } = useCreationContext();
  const consumerDetails = userStatus?.consumerDetails;
  const targetAdhocBeneficiaryFullName =
    consumerDetails?.nameEn?.fullName || consumerDetails?.nameAr?.fullName || '';

  const data = useMemo(
    () => ({ purpose: Util.Constants.OTP_GENERATION_PURPOSE.DRAHIM_ACCOUNT_WITHDRAWAL }),
    []
  );

  const onCompleteOTP = useCallback(async () => {
    try {
      const response = await API.API_Calls.Drahim.executeTransfer({
        amount: { currency: Util.Constants.CURRENCIES_LIST.SAR, value: amount },
        sourceWalletNumber,
        transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_DRAHIM,
        transactionPurpose: DRAHIM_TRANSFER.TRANSACTION_PURPOSE,
        targetAdhocBeneficiaryBankCode: DRAHIM_TRANSFER.BENEFICIARY_BANK_CODE,
        targetAdhocBeneficiaryFullName,
        targetAdhocBeneficiaryIBAN: route.params?.accountIban ?? '',
      });

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        navigation.goBack();
        return;
      }

      navigation.navigate(PrivateRoutes.DRAHIM.TOPUP_SUCCESS, {
        amount,
        transferResult: response.body,
      });
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      navigation.goBack();
    }
  }, [navigation, dispatch, amount, route.params?.accountIban, sourceWalletNumber, targetAdhocBeneficiaryFullName]);

  return { data, onCompleteOTP };
};

export default useTopupVerificationController;
