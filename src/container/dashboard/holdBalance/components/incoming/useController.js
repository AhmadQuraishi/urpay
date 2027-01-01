//@flow
import {useCallback, useRef, useState} from 'react';
import type {IncomingHoldTransactionType} from 'src/api/walletMng.types';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {getUserWallets} from 'src/redux/redux.selectors';
import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {useFocusEffect} from '@react-navigation/native';

const LIMIT = 20;

//$FlowFixMe
export const useController = () => {
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [transactions, setTransactions] = useState<
    IncomingHoldTransactionType[],
  >([]);

  const offset = useRef(0);
  const hasMore = useRef(true);

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const userWallets = useSelector(getUserWallets);

  const getPendingInfo = useCallback(
    async (isRefresh: boolean = false) => {
      try {
        setLoading(true);
        setRefreshing(isRefresh);
        const response =
          await API.API_Calls.WalletManage.getIncomingHoldBalance({
            offset: offset.current,
            limit: LIMIT,
            walletNumber: userWallets[0].id,
          });
        const holdTransactions = response.body.holdCreditTransactions || [];
        hasMore.current = holdTransactions.length === LIMIT;
        if (offset.current === 0) {
          setTransactions(holdTransactions);
        } else {
          setTransactions((prev) => [...prev, ...holdTransactions]);
        }
      } catch (e) {
        console.error({getPendingInfoError: e, message: e.message});
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        navigation.goBack();
      } finally {
        setRefreshing(false);
        setLoading(false);
      }
    },
    [dispatch, navigation, userWallets]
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

  return {
    refreshing,
    transactions,
    loading,
    onRefresh,
    onLoadMore,
  };
};
