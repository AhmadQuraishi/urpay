import { useCallback, useMemo, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserVirtualIBAN } from 'urpay/redux/redux.selectors';
import API from 'src/api';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

const useWithdrawConfirmationController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const amount = Number(route.params?.amount) || 0;
  const accountId: string | undefined = route.params?.accountId;
  const iban: string = useSelector(getUserVirtualIBAN) ?? '';
  const isFullWithdraw = Boolean(route.params?.isFullWithdraw);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const maskedIban = useMemo(() => (iban ? `${iban.slice(0, 5)}*****${iban.slice(-3)}` : ''), [iban]);

  const onConfirm = useCallback(async () => {
    setIsSubmitting(true);
    try {
      const response = await API.API_Calls.Drahim.checkWithdrawalAmount({
        withdrawalAmount: amount,
      });

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      navigation.navigate(PrivateRoutes.DRAHIM.WITHDRAW_VERIFICATION, {
        amount,
        accountId,
        isFullWithdraw,
        requiresNafathForWithdrawal: Boolean(response.body?.requiresNafathForWithdrawal),
      });
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      setIsSubmitting(false);
    }
  }, [navigation, dispatch, amount, accountId, isFullWithdraw]);

  return {
    amount,
    maskedIban,
    onConfirm,
    isSubmitting,
  };
};

export default useWithdrawConfirmationController;
