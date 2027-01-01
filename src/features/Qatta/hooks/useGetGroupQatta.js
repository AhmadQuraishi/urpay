//@flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useState} from 'react';
import API from '../../../api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import type {
  GetGroupQattaExpensesReqType,
  GetGroupQattaExpenseResType,
} from '../api/splitwise.types';

type ReturnType = {
  getQattaLoading: boolean,
  groupQatta: {
    groups: Array<any>,
    groupsCount: number,
    unsettledReceivedSharesTotalAmount: number,
    unsettledSentSharesTotalAmount: number,
  },
  groupsCount: number,
  unsettledReceivedSharesTotalAmount: number,
  unsettledSentSharesTotalAmount: number,
  getGroupQatta: (
    offset: GetGroupQattaExpensesReqType['offset'],
    limit: GetGroupQattaExpensesReqType['limit'],
    groupMemberStatusCategory: GetGroupQattaExpensesReqType['groupMemberStatusCategory'],
    withExtraInfo: GetGroupQattaExpensesReqType['withExtraInfo'],
    groupMemberStatus?: GetGroupQattaExpensesReqType['groupMemberStatus']
  ) => Promise<void>,
};

type State = {
  groups: Omit<
    GetGroupQattaExpenseResType,
    | 'groupsCount'
    | 'unsettledReceivedSharesTotalAmount'
    | 'unsettledSentSharesTotalAmount',
  >[],
  groupsCount: GetGroupQattaExpenseResType['groupsCount'],
  unsettledReceivedSharesTotalAmount: GetGroupQattaExpenseResType['unsettledReceivedSharesTotalAmount'],
  unsettledSentSharesTotalAmount: GetGroupQattaExpenseResType['unsettledSentSharesTotalAmount'],
};

export const useGetGroupQatta = (): ReturnType => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [groupQatta, setGroupQatta] = useState<State>({
    groups: [],
    groupsCount: 0,
    unsettledReceivedSharesTotalAmount: 0,
    unsettledSentSharesTotalAmount: 0,
  });

  const getGroupQatta = async (
    offset: GetGroupQattaExpensesReqType['offset'],
    limit: GetGroupQattaExpensesReqType['limit'],
    groupMemberStatusCategory: GetGroupQattaExpensesReqType['groupMemberStatusCategory'],
    withExtraInfo: GetGroupQattaExpensesReqType['withExtraInfo'],
    groupMemberStatus?: GetGroupQattaExpensesReqType['groupMemberStatus']
  ) => {
    try {
      setLoading(true);
      const data = {
        groupMemberStatus: groupMemberStatus || '',
        groupMemberStatusCategory: groupMemberStatusCategory || '',
        limit: limit || 10,
        offset: offset || 0,
        withExtraInfo: withExtraInfo || false,
      };
      const response =
        await API.API_Calls.Splitwise.getGroupQattaExpenses(data);
      if (response?.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      } else {
        if (offset === 0) {
          setGroupQatta(response.body);
        } else {
          setGroupQatta((prev) => ({
            groups: [...prev.groups, ...response?.body?.groups],
            groupsCount: response?.body?.groupsCount,
            unsettledReceivedSharesTotalAmount:
              response?.body?.unsettledReceivedSharesTotalAmount,
            unsettledSentSharesTotalAmount:
              response?.body?.unsettledSentSharesTotalAmount,
          }));
        }
        return response.body;
      }
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      return;
    } finally {
      setLoading(false);
    }
  };

  return {
    getQattaLoading: loading,
    groupQatta,
    groupsCount: groupQatta.groupsCount || 0,
    unsettledReceivedSharesTotalAmount:
      groupQatta.unsettledReceivedSharesTotalAmount || 0,
    unsettledSentSharesTotalAmount:
      groupQatta.unsettledSentSharesTotalAmount || 0,
    getGroupQatta,
  };
};
