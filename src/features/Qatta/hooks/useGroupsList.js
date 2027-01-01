import {useCallback, useEffect} from 'react';
import {GROUP_STATUS} from '../constants';
import {useGetGroupQatta} from './useGetGroupQatta';
import {useQattaIcons} from './useQattaIcons';
import {useIsFocused} from '@react-navigation/core';

export const useGroupsList = (groupStatus = GROUP_STATUS.ACTIVE) => {
  const LIMIT = 10;
  const {
    getGroupQatta,
    getQattaLoading,
    groupQatta,
    groupsCount,
    unsettledReceivedSharesTotalAmount,
    unsettledSentSharesTotalAmount,
  } = useGetGroupQatta();
  const {qattaIcons, qattaIconsLoading} = useQattaIcons();
  const isFocused = useIsFocused();

  useEffect(() => {
    let timeout;
    if (isFocused) {
      timeout = setTimeout(() => {
        getGroupQatta(0, LIMIT, groupStatus, true);
      }, 100); // small delay to avoid flicker
    }
    return () => clearTimeout(timeout);
  }, [groupStatus, isFocused]);

  const _onRefresh = useCallback(() => {
    return getGroupQatta(0, LIMIT, groupStatus, true);
  }, [groupStatus]);

  const _onLoadMore = useCallback(() => {
    if (groupQatta?.groups?.length >= groupsCount) return; // no more
    const OFFSET = groupQatta?.groups?.length || 0;
    return getGroupQatta(OFFSET, LIMIT, groupStatus, true);
  }, [groupStatus, groupQatta?.groups?.length, groupsCount]);

  return {
    loading: getQattaLoading || qattaIconsLoading,
    totalToPay: unsettledReceivedSharesTotalAmount,
    totalToReceive: unsettledSentSharesTotalAmount,
    list: groupQatta.groups,
    icons: qattaIcons?.groups,
    loadMore: _onLoadMore,
    refresh: _onRefresh,
  };
};
