import React, {useCallback, useEffect} from 'react';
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

const useController = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, [dispatch]);

  type PastOrdersResponseType = GetDMPOrderHistoryResType & APIResponseType;
  const getOrders = useCallback(
    async (
      request?: ListViewRequest
    ): Promise<ListViewResponse<DigitalOrderHistory>> => {
      const offset = request?.pagination?.offset ?? 0;
      const limit = request?.pagination?.limit ?? 20;
      if (request?.pagination?.isCompleted) {
        return {
          data: [],
          pagination: undefined,
        };
      }
      const pastOrdersDt: PastOrdersResponseType =
        await API.API_Calls.Store.getDMPOrderHistory({
          pageSize: limit,
          currentPage: offset,
          isNotIn: false,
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

      const count = pastOrdersDt?.body?.total_count;
      const data = pastOrdersDt?.body?.items;
      const newOffset = offset + 1;
      const hasMore = newOffset * limit < count;
      return {
        data,
        pagination: hasMore
          ? { offset: newOffset, limit, total: count }
          : undefined,
      };
    },
    [dispatch]
  );

  return {
    getOrders,
  };
};

export default useController;