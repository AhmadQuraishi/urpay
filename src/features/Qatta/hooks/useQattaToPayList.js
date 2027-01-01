import {useCallback, useEffect} from 'react';
import {useIndividualQatta} from './useIndividualQatta';
import {EXPENSE_STATUSE} from '../constants';
import {useIsFocused} from '@react-navigation/core';

export const useQattaToPayList = (
  groupId = '1',
  qattaStatus = EXPENSE_STATUSE.UNSETTLED
) => {
  const LIMIT = 10;
  const {
    getQattaLoading,
    receivedIndividualQatta,
    getReceivedIndividualQatta,
    receivedSharesCount,
  } = useIndividualQatta();
  const isFocused = useIsFocused();

  useEffect(() => {
    let timeout;
    if (isFocused) {
      timeout = setTimeout(() => {
        getReceivedIndividualQatta(groupId, 0, LIMIT, qattaStatus, true);
      }, 100); // small delay to avoid flicker
    }
    return () => clearTimeout(timeout);
  }, [groupId, qattaStatus, isFocused]);

  const _onRefresh = useCallback(() => {
    return getReceivedIndividualQatta(groupId, 0, LIMIT, qattaStatus);
  }, [groupId, qattaStatus]);

  const _onLoadMore = useCallback(() => {
    if (receivedIndividualQatta?.receivedShares?.length >= receivedSharesCount)
      return; // no more
    const OFFSET = receivedIndividualQatta?.receivedShares?.length || 0;
    return getReceivedIndividualQatta(groupId, OFFSET, LIMIT, qattaStatus);
  }, [
    groupId,
    qattaStatus,
    receivedIndividualQatta?.receivedShares?.length,
    receivedSharesCount,
  ]);

  return {
    loading: getQattaLoading,
    list: receivedIndividualQatta?.receivedShares,
    refresh: _onRefresh,
    loadMore: _onLoadMore,
  };
};
