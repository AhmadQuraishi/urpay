import {useCallback, useEffect, useState} from 'react';

import {
  ISectionController,
  ISectionProps,
} from '../../../interface/section.interface';
import {VIEW_STATUS_TYPE} from '../../../components/templates/dashboardSection';
import {VIEW_STATUS} from '../../../constants';
import API from 'urpay/api';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import {
  IMoneyRequest,
  IMoneyRequestResponse,
  IMoneyRequestsList,
  IMoneySent,
  IMoneySentResponse,
  REQUEST_TYPE,
  RequestType,
} from './types';

const useController = (
  props: ISectionProps
): ISectionController<IMoneyRequestsList> => {
  const [status, setStatus] = useState<VIEW_STATUS_TYPE>(VIEW_STATUS.NONE);
  const navigation = useNavigation<any>();

  // State
  const [data, setData] = useState<IMoneyRequestsList>({
    requests: {
      data: [],
      isDisabled: false,
    },
    sent: {
      data: [],
      isDisabled: false,
    },
  });

  // Handle refresh
  useEffect(() => {
    if (props.isRefresh) {
      onRetry();
    }
  }, [props.isRefresh]);

  useEffect(() => {
    fetchData().then();
  }, []);

  const fetchData = async () => {
    try {
      setStatus(VIEW_STATUS.LOADING);

      const [moneyRequests, moneySent] = await Promise.all([
        getMoneyRequests('RECEIVER'),
        getMoneyRequests('REQUESTER'),
      ]);

      if (moneyRequests.withError && moneySent.withError) {
        setStatus(VIEW_STATUS.ERROR);
        return;
      }

      const newData: IMoneyRequestsList = {
        requests: {
          data: moneyRequests.body.moneyRequests as IMoneyRequest[],
          isDisabled: moneyRequests.body.moneyRequestsCount === 0,
        },
        sent: {
          data: moneySent.body.moneyRequests as IMoneySent[],
          isDisabled: moneySent.body.moneyRequestsCount === 0,
        },
      };

      setData(newData);
      const {sent, requests} = newData;

      setStatus(
        requests.isDisabled && sent.isDisabled
          ? VIEW_STATUS.EMPTY
          : VIEW_STATUS.SUCCESS
      );
    } catch (error) {
      setStatus(VIEW_STATUS.ERROR);
    }
  };

  // Handle item press
  const onItemPress = (
    item?: IMoneyRequestsList | undefined,
    index?: number,
    payload?: RequestType
  ) => {
    navigation.navigate(PRV_Routes.MONEY_REQUEST.DASHBOARD, {
      initialTab: payload === REQUEST_TYPE.REQUESTER ? 'sent' : 'received',
    });
  };

  // Navigate to marketplace
  const viewAll = () => {
    navigation.navigate(PRV_Routes.MONEY_REQUEST.DASHBOARD, {
      initialTab: 'received',
    });
  };

  // Retry data fetch
  const onRetry = async () => {
    await fetchData();
  };

  // api calls
  const getMoneyRequests = async (
    type: RequestType
  ): Promise<IMoneySentResponse | IMoneyRequestResponse> => {
    try {
      const response = await API.API_Calls.MoneyRequest.moneyRequestListInquiry(
        {
          limit: 3,
          offset: 0,
          onlyPending: true,
          requestUserRole: type,
        }
      );
      return response;
    } catch (e) {
      return {
        body: {
          moneyRequests: [],
          moneyRequestsCount: 0,
        },
        withError: true,
      };
    }
  };

  return {
    status,
    data: [data],
    fetchData,
    onRetry,
    onItemPress,
    viewAll,
  };
};

export default useController;
