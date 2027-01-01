// @flow
import {useCallback, useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import type {GetExpenseGroupMembersListResType} from '../api/splitwise.types';
import {useIsFocused} from '@react-navigation/core';
export const useGroupInfo = (groupId: string) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState(true);
  const [groupInfo, setGroupInfo] =
    useState<GetExpenseGroupMembersListResType>();

  const _getGroupInfo = useCallback(async () => {
    setLoading(true);
    const response: {body: GetExpenseGroupMembersListResType} =
      await API.API_Calls.Splitwise.getExpenseGroupMembersList({
        groupId: groupId,
        withGroupInfo: true,
      });
    setLoading(false);
    if (response.withError) {
      dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      return;
    } else {
      setGroupInfo(response.body);
    }
  }, [groupId]);

  useEffect(() => {
    if (groupId && isFocused) _getGroupInfo();
  }, [groupId, isFocused, _getGroupInfo]);

  return {
    loading,
    groupInfo: groupInfo?.expenseGroupInformation,
    members: groupInfo?.memebers,
  };
};
