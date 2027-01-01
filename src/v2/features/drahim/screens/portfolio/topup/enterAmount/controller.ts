import { useCallback, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils/index';
import API from 'src/api';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useCreationContext } from '../../../kyc/context/creationContext';

const useTopupAmountController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const amountSuggestions = Util.RemoteConfig.getTopUpAmountSuggestions();

  const wallets = useSelector(getUserWallets);
  const sourceWalletNumber = wallets?.[0]?.id ?? '';
  const { userStatus } = useCreationContext();
  const consumerDetails = userStatus?.consumerDetails;
  const targetAdhocBeneficiaryFullName =
    consumerDetails?.nameEn?.fullName || consumerDetails?.nameAr?.fullName || '';

  const [isValidating, setIsValidating] = useState(false);

  const onNext = useCallback(
    async (amount: number) => {
      setIsValidating(true);
      try {
        const response = await API.API_Calls.Drahim.validateTransfer({
          amount: { currency: Util.Constants.CURRENCIES_LIST.SAR, value: amount },
          sourceWalletNumber,
          targetAdhocBeneficiaryFullName,
          targetAdhocBeneficiaryIBAN: route.params?.accountIban ?? '',
          transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_DRAHIM,
        });

        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        navigation.navigate(PrivateRoutes.DRAHIM.TOPUP_CONFIRMATION, {
          amount,
          fees: response.body?.fees ?? [],
          portfolioName: route.params?.portfolioName,
          accountIban: route.params?.accountIban,
        });
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      } finally {
        setIsValidating(false);
      }
    },
    [navigation, dispatch, route.params?.portfolioName, route.params?.accountIban, sourceWalletNumber, targetAdhocBeneficiaryFullName]
  );

  return { suggestedAmounts: amountSuggestions?.topupSuggestions, isValidating, onNext };
};

export default useTopupAmountController;
