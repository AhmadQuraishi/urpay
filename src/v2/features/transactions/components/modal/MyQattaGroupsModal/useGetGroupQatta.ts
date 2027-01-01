import {useState, useCallback} from 'react';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {GetGroupQattaExpensesReqType} from 'src/features/Qatta/api/splitwise.types';
import api from 'urpay/api';

type GroupQattaResponse = {
  groups: Array<any>;
  groupsCount: number;
  unsettledReceivedSharesTotalAmount: number;
  unsettledSentSharesTotalAmount: number;
};

type ReturnType = {
  getQattaLoading: boolean;
  getGroupQatta: (
    offset: GetGroupQattaExpensesReqType['offset'],
    limit: GetGroupQattaExpensesReqType['limit'],
    groupMemberStatusCategory: GetGroupQattaExpensesReqType['groupMemberStatusCategory'],
    withExtraInfo: GetGroupQattaExpensesReqType['withExtraInfo'],
    groupMemberStatus?: GetGroupQattaExpensesReqType['groupMemberStatus']
  ) => Promise<GroupQattaResponse | undefined>;
};

export const useGetGroupQatta = (): ReturnType => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  const getGroupQatta = useCallback(
    async (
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
          await api.API_Calls.Splitwise.getGroupQattaExpenses(data);

        if (response?.withError === true) {
          return dispatch(
            SetToast(api.getErrorMessage(response.errorCode), 'danger')
          );
        } else {
          return response.body;
        }
      } catch (e: any) {
        setLoading(false);
        dispatch(SetToast(api.getErrorMessage(e.errorCode), 'danger'));
        return;
      } finally {
        setLoading(false);
      }
    },
    [dispatch]
  );

  return {
    getQattaLoading: loading,
    getGroupQatta,
  };
};
