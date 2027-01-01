//@flow
import {useCallback, useRef, useState} from 'react';
import type {OutgoingHoldTransactionType} from 'src/api/walletMng.types';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {DeviceEventEmitter} from 'react-native';
import {Util} from 'src/util';
import {useFocusEffect} from '@react-navigation/native';
import {getUserAvailableBalance} from 'src/redux/redux.selectors';

const LIMIT = 10;

const transactionRequestTypes = [
  'WALLET_OBLIGATION_INCIDENT_CUSTOMER_REQUEST',
  'WALLET_OBLIGATION_INCIDENT_EXTERNAL',
  'WALLET_OBLIGATION_INCIDENT_PEOPLE',
  'WALLET_OBLIGATION_INCIDENT_PROCESS',
  'WALLET_OBLIGATION_INCIDENT_SUSPICIOUS',
  'WALLET_OBLIGATION_INCIDENT_SYSTEM',
  'WALLET_OBLIGATION_INCIDEN_FRAUD_REPORTING',
  'WALLET_OBLIGATION_WRONG_SETTLEMENT',
];

type Props = {
  onSetBalance: (number) => any,
};

//$FlowFixMe
export const useController = ({onSetBalance}: Props) => {
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [transactions, setTransactions] = useState<
    OutgoingHoldTransactionType[],
  >([]);
  const [unsettledAmount, setUnsettledAmount] = useState(0);

  const offset = useRef(0);
  const hasMore = useRef(true);

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const availableBalance = useSelector(getUserAvailableBalance);

  const getPendingInfo = useCallback(
    async (isRefresh: boolean = false) => {
      try {
        setLoading(true);
        setRefreshing(isRefresh);
        const [response1, response2] = await Promise.all([
          API.API_Calls.WalletManage.getOutgoingHoldAmounts({
            transactionRequestTypes,
          }),
          API.API_Calls.WalletManage.getOutgoingHoldTransactions({
            limit: LIMIT,
            offset: offset.current,
            transactionRequestTypes,
          }),
        ]);
        if (response1.withError) {
          throw response1;
        }
        if (response2.withError) {
          throw response2;
        }
        const {totalUnsettledAmount, totalDueAmount} = response1.body || {};
        setUnsettledAmount(totalUnsettledAmount);
        onSetBalance((totalDueAmount || 0) + (totalUnsettledAmount || 0));
        const holdTransactions = response2.body?.pendingHoldTransactions || [];
        hasMore.current = holdTransactions.length === LIMIT;
        if (offset.current === 0) {
          setTransactions(holdTransactions);
        } else {
          setTransactions((prev) => [...prev, ...holdTransactions]);
        }
      } catch (e) {
        console.error({onStartGameError: e, message: e.message});
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        navigation.goBack();
      } finally {
        setRefreshing(false);
        setLoading(false);
      }
    },
    [dispatch]
  );

  useFocusEffect(
    useCallback(() => {
      getPendingInfo();
    }, [])
  );

  const onRefresh = useCallback(() => {
    if (!loading) {
      offset.current = 0;
      setTransactions([]);
      getPendingInfo(true);
    }
  }, [getPendingInfo, loading]);

  const onLoadMore = useCallback(() => {
    if (!loading && hasMore.current) {
      offset.current += LIMIT;
      getPendingInfo();
    }
  }, [getPendingInfo, loading]);

  const onAddMoney = () => {
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
  };

  return {
    availableBalance,
    transactions,
    loading,
    refreshing,
    loadingMore: loading && offset.current !== 0,
    unsettledAmount,
    onLoadMore,
    onRefresh,
    onAddMoney,
  };
};
