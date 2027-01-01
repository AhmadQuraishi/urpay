//@flow
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useFocusEffect} from '@react-navigation/core';
import axios from 'axios';
import moment from 'moment';

import API from 'src/api';
import {SetIsTabsShowing, SetToast} from 'src/redux/redux.actions';
import {Util} from 'src/util';
import AppContext from 'src/util/AppContext';
import type {TTabs} from 'src/features/sadad/types';
import type {
  PrizeGameFields,
  TransactionGameType,
} from 'src/features/transactionsGame/api/types';
import {GAME_TYPE} from 'src/features/transactionsGame/util/constants';

const LIMIT = 10;

//$FlowFixMe
export const useController = () => {
  const [activeTab, setActiveTab] = useState<0 | 1>(0);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [games, setGames] = useState<TransactionGameType[]>([]);
  const [prizeInfo, setPrizeInfo] = useState<PrizeGameFields | {}>({});
  const [availableAttempts,setAvailableAttempts] =useState(0);

  const offset = useRef(0);
  const hasMore = useRef(true);
  const isFetching = useRef(true);
  const cancelSource = useRef<any>();
  const modalRef = useRef<any>(null);

  const {t} = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    const isOnboarded = AppContext.get(
      Util.Constants.MMKV_KEYS.TRANSACTION_GAME_ONBOARDED,
      true
    );
    if (!isOnboarded) {
      setTimeout(() => {
        modalRef.current?.open?.('top');
      }, 1000);
      AppContext.put(
        Util.Constants.MMKV_KEYS.TRANSACTION_GAME_ONBOARDED,
        true,
        true
      );
    }
  }, []);

  const tabs = useMemo(
    (): TTabs => [
      {text: t('PendingCashBack.Tab')},
      {text: t('PastCashback.Tab')},
    ],
    [t]
  );

  const getGamesList = useCallback(
    async (isRefreshing: boolean = false) => {
      try {
        if (isRefreshing) {
          offset.current = 0;
          hasMore.current = true;
        }
        isFetching.current = true;
        setLoading(true);
        setRefreshing(isRefreshing);
        cancelSource.current?.cancel?.('tab switched');
        cancelSource.current = axios.CancelToken.source();
        const response =
          await API.API_Calls.TransactionsGame.getTransactionsGames(
            {
              sortBy: 'CREATION',
              sortDirection: 'DESC',
              fromDate: moment()
                .subtract(1, 'year')
                .locale('en')
                .format('DD-MM-YYYY'),
              toDate: moment().locale('en').format('DD-MM-YYYY'),
              limit: LIMIT,
              offset: offset.current,
              status: activeTab === 0 ? 'PENDING' : 'EXPIRED',
            },
            {cancelToken: cancelSource.current.token},
            isRefreshing
          );
        if (response.withError) {
          throw response;
        }

        const {
          gameTransactionsList = [],
          count,
          prizeGameAttempts = 0,
          eligibleTransactionsCount = 0,
          ...prizeFields
        } = response.body || {};
        setPrizeInfo({
          ...prizeFields,
          prizeSpendingThreshold: prizeFields.basicPrizeThreshold
        });
        if (activeTab == 0) {
          setAvailableAttempts(prizeGameAttempts)
        }
        const isFirstPage = offset.current === 0;
        hasMore.current = gameTransactionsList.length === LIMIT
        if (isFirstPage) {
          setGames(gameTransactionsList);
        } else {
          setGames(prev => [...prev, ...gameTransactionsList]);
        }
      } catch (e) {
        console.error({onPlayGameError: e, message: e.message});
        if (e?.message !== 'tab switched') {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
      } finally {
        isFetching.current = false;
        setRefreshing(false);
        setLoading(false);
      }
    },
    [activeTab, dispatch]
  );

  const onRefresh = useCallback(() => {
    if (!loading) {
      offset.current = 0;
      setGames([]);
      getGamesList(true);
    }
  }, [getGamesList, loading]);

  const onLoadMore = useCallback(() => {
    if (!isFetching.current && hasMore.current && games.length > 0) {
      offset.current += LIMIT;
      getGamesList();
    }
  }, [getGamesList, games.length]);

  useFocusEffect(
    useCallback(() => {
      offset.current = 0;
      setGames([]);
      getGamesList();
    }, [getGamesList])
  );


  return {
    tabs,
    games,
    refreshing,
    loading: loading && offset.current === 0,
    loadingMore: loading && offset.current > 0,
    prizeInfo,
    modalRef,
    activeTab,
    setActiveTab,
    onLoadMore,
    onRefresh,
    availableAttempts
  };
};
