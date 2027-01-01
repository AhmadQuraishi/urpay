import { useCallback, useEffect, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { SetToast } from 'urpay/redux/redux.actions';
import { Util } from 'urpay/utils/index';
import languageUtil from 'urpay/utils/languageUtil';
import API from 'src/api';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { DRAHIM_WITHDRAWAL_TYPE } from '../../../../api/constants';
import type { DrahimWithdrawalType } from '../../../../api/drahim.types';

const useWithdrawAmountController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const accountId: string | undefined = route.params?.accountId;
  const availableBalance = Number(route.params?.balance) || 0;
  const [portfolioName, setPortfolioName] = useState('');
  const [withdrawalType, setWithdrawalType] = useState<DrahimWithdrawalType>(DRAHIM_WITHDRAWAL_TYPE.PARTIAL);
  const amountSuggestions = Util.RemoteConfig.getTopUpAmountSuggestions();

  const getAccountDetails = useCallback(async () => {
    if (!accountId) {
      return;
    }

    try {
      const response = await API.API_Calls.Drahim.getAccountById(accountId);
      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      const account = response.body;
      setPortfolioName(
        languageUtil.translate({ en: account?.portfolio?.name?.en, ar: account?.portfolio?.name?.ar })
      );
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    }
  }, [accountId, dispatch]);

  useEffect(() => {
    getAccountDetails();
  }, [getAccountDetails]);

  const onWithdrawalTypeChange = useCallback((type: DrahimWithdrawalType) => {
    setWithdrawalType(type);
  }, []);

  const onNext = useCallback(
    (amount: number) => {
      if (withdrawalType === DRAHIM_WITHDRAWAL_TYPE.PARTIAL && amount > availableBalance) {
        dispatch(SetToast(t('neopWallet&Vas.Withdraw.ErrorMsg1'), 'danger'));
        return;
      }
      navigation.navigate(PrivateRoutes.DRAHIM.WITHDRAW_CONFIRMATION, {
        amount,
        accountId,
        isFullWithdraw: withdrawalType === DRAHIM_WITHDRAWAL_TYPE.FULL,
      });
    },
    [navigation, accountId, withdrawalType, availableBalance, dispatch, t]
  );

  return {
    portfolioName,
    availableBalance,
    withdrawalType,
    suggestedAmounts: amountSuggestions?.topupSuggestions,
    onWithdrawalTypeChange,
    onNext,
  };
};

export default useWithdrawAmountController;
