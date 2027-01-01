//@flow

import React, {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import API from 'urpay/api';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import {
  DigitalOrderHistory,
  GetDMPOrderHistoryReqType,
  GetDMPOrderHistoryResType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {APIResponseType} from 'urpay/types';
import {IChoiceChipProps} from 'src/v2/components/organisms/choiceBar';

const useController = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState(1);

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, [dispatch]);
  const tabs: IChoiceChipProps<any>[] = [
    {label: {key: 'Active.Tab'}, payload: 0},
    {label: {key: 'Completed.Tab'}, payload: 1},
  ];
  type PastOrdersResponseType = GetDMPOrderHistoryResType & APIResponseType;
  const getOrders = useCallback(
    async (
      request?: ListViewRequest
    ): Promise<ListViewResponse<DigitalOrderHistory>> => {
      const offset = request?.pagination?.offset ?? 0;
      const limit = request?.pagination?.limit ?? 20;
      const pageNumber = offset + 1;
      if (request?.pagination?.isCompleted) {
        return {
          data: [],
          pagination: undefined,
        };
      }
      const pastOrdersDt: PastOrdersResponseType =
        await API.API_Calls.Store.getDMPOrderHistory({
          pageSize: limit,
          currentPage: pageNumber,
          isNotIn: activeTab === 0,
          status: ['complete', 'canceled'],
        } as GetDMPOrderHistoryReqType);
      if (pastOrdersDt.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(pastOrdersDt.errorCode), 'danger')
        );
        return {
          data: [],
          pagination: request?.pagination,
        };
      }

      const count = pastOrdersDt?.body?.total_count ?? 0;
      const data = pastOrdersDt?.body?.items ?? [];
      return {
        data,
        pagination: {
          ...request?.pagination,
          count,
          total: count,
          offset: pageNumber,
          limit,
          isCompleted: pageNumber * limit >= count,
        },
      };
    },
    [activeTab, dispatch]
  );

  return {
    t,
    activeTab,
    tabs,
    getOrders,
    setActiveTab,
  };
};
export default useController;
