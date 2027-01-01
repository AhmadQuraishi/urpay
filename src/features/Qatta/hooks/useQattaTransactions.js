import {useEffect} from 'react';
import {useIndividualQatta} from './useIndividualQatta';
import {EXPENSE_STATUSE} from '../constants';
import {useIsFocused} from '@react-navigation/core';

export const useQattaTransactions = (groupId = '1') => {
  const {
    getQattaLoading,
    unsettledReceivedSharesTotalAmount,
    unsettledSentSharesTotalAmount,
    getReceivedIndividualQatta,
    getSentIndividualQatta,
  } = useIndividualQatta();
  const isFocused = useIsFocused();
  useEffect(() => {
    let timeout;
    if (isFocused) {
      timeout = setTimeout(() => {
        const data = [
          groupId,
          0, // offset
          1, // limit
          EXPENSE_STATUSE.UNSETTLED,
          true,
        ];
        Promise.all([
          getSentIndividualQatta(...data),
          getReceivedIndividualQatta(...data),
        ]);
      }, 100); // small delay to avoid flicker
    }
    return () => clearTimeout(timeout);
  }, [isFocused]);

  return {
    loading: getQattaLoading,
    loadingMore: false,
    totalToPay: unsettledReceivedSharesTotalAmount,
    totalToReceive: unsettledSentSharesTotalAmount,
  };
};
