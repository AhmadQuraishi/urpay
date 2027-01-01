import * as React from 'react';
import {useState} from 'react';
import API from '../../../api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';

export const useIndividualQatta = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [sentIndividualQatta, setSentIndividualQatta] = useState({
    sentExpenses: [],
    sentExpensesCount: 0,
    unsettledSentSharesTotalAmount: 0,
  });
  const [receivedIndividualQatta, setReceivedIndividualQatta] = useState({
    receivedShares: [],
    receivedSharesCount: 0,
    unsettledReceivedSharesTotalAmount: 0,
  });

  const getSentIndividualQatta = async (
    id,
    offset,
    limit,
    expenseStatus,
    withExtraInfo,
    invalidateCache
  ) => {
    try {
      setLoading(true);
      const data = {
        expenseStatus: expenseStatus || '',
        limit: limit || 10,
        offset: offset || 0,
        groupId: id,
        withExtraInfo: withExtraInfo || false,
        invalidateCache: invalidateCache || false,
      };
      const response = await API.API_Calls.Splitwise.getSentExpenses(data);
      if (response?.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      } else {
        if (offset === 0) {
          setSentIndividualQatta(response.body);
        } else {
          setSentIndividualQatta((prev) => ({
            sentExpenses: [
              ...prev.sentExpenses,
              ...response?.body?.sentExpenses,
            ],
            sentExpensesCount: response?.body?.sentExpensesCount,
            unsettledSentSharesTotalAmount:
              response?.body?.unsettledSentSharesTotalAmount,
          }));
        }
        return response.body;
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      return;
    } finally {
      setLoading(false);
    }
  };
  const getReceivedIndividualQatta = async (
    id,
    offset,
    limit,
    shareStatusCategory,
    withExtraInfo,
    invalidateCache
  ) => {
    setLoading(true);
    const data = {
      shareStatusCategory: shareStatusCategory || '',
      limit: limit || 10,
      offset: offset || 0,
      groupId: id,
      withExtraInfo: withExtraInfo || false,
      invalidateCache: invalidateCache || false,
    };
    try {
      const response = await API.API_Calls.Splitwise.getReceivedShare(data);
      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      } else {
        if (offset === 0) {
          setReceivedIndividualQatta(response.body);
        } else {
          setReceivedIndividualQatta((prev) => ({
            receivedShares: [
              ...prev.receivedShares,
              ...response?.body?.receivedShares,
            ],
            receivedSharesCount: response?.body?.receivedSharesCount,
            unsettledReceivedSharesTotalAmount:
              response?.body?.unsettledReceivedSharesTotalAmount,
          }));
        }
        return response.body;
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      return;
    } finally {
      setLoading(false);
    }
  };

  return {
    getQattaLoading: loading,
    sentIndividualQatta,
    sentExpensesCount: sentIndividualQatta.sentExpensesCount || 0,
    unsettledSentSharesTotalAmount:
      sentIndividualQatta.unsettledSentSharesTotalAmount || 0,
    receivedIndividualQatta,
    receivedSharesCount: receivedIndividualQatta.receivedSharesCount || 0,
    unsettledReceivedSharesTotalAmount:
      receivedIndividualQatta.unsettledReceivedSharesTotalAmount || 0,
    getSentIndividualQatta,
    getReceivedIndividualQatta,
  };
};
