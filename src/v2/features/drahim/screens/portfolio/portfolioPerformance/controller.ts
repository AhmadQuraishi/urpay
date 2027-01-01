import { useCallback, useState } from 'react';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import moment from 'moment';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import languageUtil from 'urpay/utils/languageUtil';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { RISK_LEVEL_CONFIG } from '../../../utils/helper';
import type { AccountResource } from '../../../api/drahim.types';
import {
  DRAHIM_ORDER_DIRECTION,
  DRAHIM_TRANSACTION_STATUS,
  DRAHIM_TRANSACTION_TYPE,
} from '../../../api/constants';

type AccountHoldingItem = {
  id: string;
  name: string;
  category: string;
  percentage: number;
  assetValue: number;
  units: number;
  colorHex?: string;
};

type PortfolioSummary = {
  name: string;
  iban: string;
  amount: number;
  riskLabel: { key: string };
  riskIconName?: string;
  riskBackgroundKey: string;
  riskContentKey: string;
  cost: number;
  totalGainLoss: number;
};

type WithdrawalStatus = {
  activeStepIndex: number;
  steps: { id: string; label: { key: string }; timestamp?: string }[];
};

const usePortfolioPerformanceController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const accountId: string | undefined = route.params?.accountId;
  const [isAllocationExpanded, setIsAllocationExpanded] = useState(true);
  const [portfolio, setPortfolio] = useState<PortfolioSummary | null>(null);
  const [holdings, setHoldings] = useState<AccountHoldingItem[]>([]);
  const [withdrawalStatus, setWithdrawalStatus] = useState<WithdrawalStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const getAccountHoldingItems = useCallback(
    (account?: AccountResource | null): AccountHoldingItem[] =>
      (account?.assets ?? []).map((asset, index) => {
        const assetClass = asset.symbol?.asset_class;
        return {
          id: asset.symbol?.id ?? String(index),
          name: languageUtil.translate({ en: asset.symbol?.label?.en, ar: asset.symbol?.label?.ar }),
          category: languageUtil.translate({ en: assetClass?.label?.en, ar: assetClass?.label?.ar }),
          percentage: Math.round(asset.percent_of_account ?? 0),
          assetValue: asset.value ?? 0,
          units: asset.qty ?? 0,
          colorHex: assetClass?.color_hex,
        };
      }),
    []
  );

  const getAccountDetails = useCallback(async () => {
    if (!accountId) {
      setIsLoading(false);
      return;
    }

    try {
      const response = await API.API_Calls.Drahim.getAccountById(accountId);
      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      const account = response.body;
      const riskConfig = RISK_LEVEL_CONFIG[account?.portfolio?.risk_level ?? ''] ?? RISK_LEVEL_CONFIG.BALANCED;
      setPortfolio({
        name: languageUtil.translate({ en: account?.portfolio?.name?.en, ar: account?.portfolio?.name?.ar }),
        iban: account?.iban ?? '',
        amount: account?.balance ?? 0,
        riskLabel: { key: riskConfig.labelKey },
        riskIconName: riskConfig.iconName,
        riskBackgroundKey: riskConfig.backgroundKey,
        riskContentKey: riskConfig.contentKey,
        cost: account?.user_cost ?? 0,
        totalGainLoss: account?.change_value ?? 0,
      });
      setHoldings(getAccountHoldingItems(account));
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      setIsLoading(false);
    }
  }, [accountId, dispatch, getAccountHoldingItems]);

  const getActiveWithdrawal = useCallback(async () => {
    try {
      const listResponse = await API.API_Calls.Drahim.listTransactions({
        transaction_type: [DRAHIM_TRANSACTION_TYPE.WITHDRAWAL],
        transaction_status: [DRAHIM_TRANSACTION_STATUS.PENDING],
        order_direction: DRAHIM_ORDER_DIRECTION.DESC,
        limit: 1,
      });
      const transactionId = listResponse.withError ? undefined : listResponse.body?.result_list?.[0]?.id;
      if (!transactionId) {
        setWithdrawalStatus(null);
        return;
      }
      const detailResponse = await API.API_Calls.Drahim.getTransactionById(transactionId);
      if (detailResponse.withError) {
        setWithdrawalStatus(null);
        return;
      }
      const timestamp = detailResponse.body?.timestamp;
      setWithdrawalStatus({
        activeStepIndex: 0,
        steps: [
          {
            id: 'sent',
            label: { key: 'neopWallet&Vas.ReqStat.Label1' },
            timestamp: timestamp ? moment(timestamp).format('DD.MM.YYYY - h:mm A') : undefined,
          },
          { id: 'settle', label: { key: 'neopWallet&Vas.ReqStat.Label2' } },
          { id: 'transfer', label: { key: 'neopWallet&Vas.ReqStat.Label3' } },
        ],
      });
    } catch (e) {}
  }, []);

  useFocusEffect(
    useCallback(() => {
      getAccountDetails();
      getActiveWithdrawal();
    }, [getAccountDetails, getActiveWithdrawal])
  );

  const onToggleAllocation = useCallback(() => {
    setIsAllocationExpanded((prev) => !prev);
  }, []);

  const onTopUp = useCallback(() => {
    navigation.navigate(PrivateRoutes.DRAHIM.TOPUP_AMOUNT, {
      portfolioName: portfolio?.name,
      accountIban: portfolio?.iban,
    });
  }, [navigation, portfolio?.name, portfolio?.iban]);

  const onWithdraw = useCallback(() => {
    if (!portfolio?.amount || portfolio.amount <= 0) {
      dispatch(SetToast(t('neopWallet&Vas.PortfDets.ErrorMsg1'), 'danger'));
      return;
    }
    navigation.navigate(PrivateRoutes.DRAHIM.WITHDRAW_AMOUNT, {
      accountId,
      balance: portfolio.amount,
    });
  }, [navigation, accountId, portfolio?.amount, dispatch, t]);

  return {
    portfolio,
    holdings,
    isLoading,
    withdrawalStatus,
    isAllocationExpanded,
    onToggleAllocation,
    onTopUp,
    onWithdraw,
  };
};

export default usePortfolioPerformanceController;
