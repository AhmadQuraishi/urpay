import {useCallback, useEffect} from 'react';
import {useIndividualQatta} from './useIndividualQatta';
import {EXPENSE_STATUSE} from '../constants';
import {useQattaIcons} from './useQattaIcons';
import {useIsFocused} from '@react-navigation/core';

export const useQattaToReceiveList = (
  groupId = '1',
  qattaStatus = EXPENSE_STATUSE.UNSETTLED
) => {
  const LIMIT = 10;
  const {
    getQattaLoading,
    sentIndividualQatta,
    getSentIndividualQatta,
    sentExpensesCount,
  } = useIndividualQatta();
  const {qattaIcons, qattaIconsLoading} = useQattaIcons();
  const isFocused = useIsFocused();

  useEffect(() => {
    let timeout;
    if (isFocused) {
      timeout = setTimeout(() => {
        getSentIndividualQatta(groupId, 0, LIMIT, qattaStatus);
      }, 100); // small delay to avoid flicker
    }
    return () => clearTimeout(timeout);
  }, [groupId, qattaStatus, isFocused]);

  const _onRefresh = useCallback(() => {
    return getSentIndividualQatta(groupId, 0, LIMIT, qattaStatus);
  }, [groupId, qattaStatus]);

  const _onLoadMore = useCallback(() => {
    if (sentIndividualQatta?.sentExpenses?.length >= sentExpensesCount) return; //no more
    const OFFSET = sentIndividualQatta?.sentExpenses?.length || 0;
    return getSentIndividualQatta(groupId, OFFSET, LIMIT, qattaStatus);
  }, [
    groupId,
    qattaStatus,
    sentIndividualQatta?.sentExpenses?.length,
    sentExpensesCount,
  ]);

  return {
    loading: getQattaLoading || qattaIconsLoading,
    icons: {...(qattaIcons?.individual || {}), ...(qattaIcons?.groups || {})},
    list: sentIndividualQatta?.sentExpenses,
    loadMore: _onLoadMore,
    refresh: _onRefresh,
  };
};
