import {useEffect, useState, useCallback, useMemo, useRef} from 'react';
import API from 'urpay/api';
import {Util} from 'urpay/utils/index';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {ICellViewProps} from '../../molecules/cellView';
import {IEmptyViewProps} from '../../molecules/emptyView';
import {
  TransactionsListNavigationConfig,
  toTransactionsListParams,
} from './types';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {useSelector} from 'react-redux';

import TransactionsV2Api from 'src/v2/features/transactions/apis/transactions';

interface UseControllerProps {
  walletNum?: string; // Optional walletNum prop
  limit: number;
  offset: number;
  navigationConfig: TransactionsListNavigationConfig;
}

const useController = ({
  walletNum: propWalletNum,
  limit,
  offset,
  navigationConfig,
}: UseControllerProps) => {
  const selectorWalletNum = useSelector(getUserWallets)[0]?.id;
  const walletNum = propWalletNum || selectorWalletNum;

  const navigation = useNavigation<any>();
  const {AppStylesV2} = useTheme();
  const [transactions, setTransactions] = useState<ICellViewProps[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const api = useMemo(() => {
    return {
      transactions: new TransactionsV2Api(
        API.validateResponse,
        API.callAPI.bind(API) as any,
        API.CONSTANTS as any
      ),
    };
  }, []);

  const getAmountColor = useCallback(
    (type: 'CREDIT' | 'DEBIT') =>
      type === 'CREDIT'
        ? AppStylesV2.content_positive
        : AppStylesV2.content_negative,
    [AppStylesV2]
  );

  const formatDate = useCallback((isoDateString: string): string => {
    if (!isoDateString) {
      return '--';
    }

    const date = new Date(isoDateString);
    if (isNaN(date.getTime())) {
      return '--';
    }

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}.${month}.${year}`;
  }, []);

  // Memoize params to prevent unnecessary refetches
  // Use deep comparison via JSON.stringify for stability
  const stableParams = useMemo(() => {
    return navigationConfig?.params || {};
  }, [JSON.stringify(navigationConfig?.params || {})]);

  const onHeaderPress = useCallback(() => {
    const listParams = toTransactionsListParams(navigationConfig);
    navigation.navigate(PrivateRoutes.DASHBOARD.AllTransactionList, listParams);
  }, [navigation, navigationConfig]);
  

  const onItemPress = useCallback(
    (id: string, item: any) => {
      
      if (item) {
        const detailsParams = {
          referenceId: id,
          walletId: walletNum,
          txnType: item.transactionRequestType,
        };
        const parentNav = (navigation as any).getParent?.();
        if (parentNav) {
          parentNav.navigate(
            PrivateRoutes.TRANSACTIONS.TRANSACTIONS_DETAILS,
            detailsParams
          );
        } else {
          (navigation as any).navigate(
            PrivateRoutes.TRANSACTIONS.TRANSACTIONS_DETAILS,
            detailsParams
          );
        }
      }
    },
    [navigation, walletNum]
  );

  const emptyViewProps = useMemo<IEmptyViewProps>(() => {
    return {
      iconName: 'MingcuteBillLine',
      titleKey: {key: 'neopTransactions.None.Title'},
      subTitleKey: {key: 'neopTransactions.None.Description'},
    };
  }, []);

  const requestKeyRef = useRef<string>('');

  useEffect(() => {
    if (!walletNum) {
      return;
    }

    const paramsKey = JSON.stringify(stableParams);
    const requestKey = `${walletNum}-${offset}-${limit}-${paramsKey}`;

    if (requestKeyRef.current === requestKey) {
      return;
    }

    requestKeyRef.current = requestKey;

    let isCancelled = false;

    const fetchData = async () => {
      try {
        setLoading(true);

        const apiParams: any = {
          walletNum,
          offset,
          limit,
          ...stableParams,
        };

        const response = (await api.transactions.transactionHistory(
          apiParams
        )) as any;
        if (isCancelled) {
          return;
        }

        const mappedData = (response.body?.transactions ?? []).map(
          (item: any) => {
            const transformed = Util.Functions.GetTransactionListData(item);
            return {
              ...transformed,
              transactionRequestType: item.transactionRequestType,
            };
          }
        );

        const mappedTransactions = mappedData.map((txn) => {
          return {
            id: txn?.id?.toString(),
            title: txn?.title || txn?.transactionRequestType || 'Transaction',
            subtitle:
              txn?.subTitle ||
              txn?.counterpartPartyNameEn ||
              txn?.counterpartPartyNameAr ||
              '--',
            subtitleLinkLabel: Util.Functions.GetCreditCardType(txn?.vpan),
            amount: txn?.amount,
            amountColor: getAmountColor(txn?.type),
            currency: txn?.currency || 'SAR',
            status: formatDate(txn?.transactionDateAndTime),
            statusColor: AppStylesV2.content_paragraph,
            avatar: {
              iconName: txn?.icon?.icon || undefined,
              backgroundColor: txn?.icon?.bg || AppStylesV2.background_default,
              fill: txn?.icon?.color,
              text: txn?.icon?.icon
                ? ''
                : txn?.title?.charAt(0) ||
                  txn?.transactionRequestType?.charAt(0) ||
                  '?',
              textColor: txn?.icon?.color,
              size: 'small',
            },
            item: txn,
            ...(txn?.badgeIconName && {badgeIconName: txn.badgeIconName}),
            ...(txn?.badgeCountryCode && {
              badgeCountryCode: txn.badgeCountryCode,
            }),
          } as ICellViewProps;
        });

        if (!isCancelled) {
          setTransactions(mappedTransactions);
        }
      } catch (e) {
        if (!isCancelled) {
          setLoading(false);
          // Error is handled silently - empty state will be shown
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isCancelled = true;
    };
  }, [
    walletNum,
    offset,
    limit,
    stableParams,
    AppStylesV2,
    getAmountColor,
    formatDate,
  ]);

  return {transactions, loading, onHeaderPress, onItemPress, emptyViewProps};
};

export default useController;
