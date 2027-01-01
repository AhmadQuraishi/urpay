//@flow

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import API from 'urpay/api';
import _ from 'lodash';
import { SetToast } from '../redux/redux.actions/setToast';
import type { GetWalletConsumedLimitResType } from 'src/api';

type LimitCustom = {
  percent: number,
  remainingLimit: null | number,
  total: number,
};

type ReturnType = {
  limit: LimitCustom & GetWalletConsumedLimitResType,
  getConsumption: (
    walletId: string,
    type: 'INCOMING' | 'OUTGOING',
    transactionId?: string
  ) => Promise<void>,
  consumptionLoading: boolean,
};

export const useLimitConsumption = (loaderHideDelay?: number): ReturnType => {
  const [consumptionLoading, setConsumptionLoading] = useState(false);
  const [limit, setLimit] = useState < ConsumptionLimit > ({
    percent: 0,
    remainingLimit: null,
    total: 0,
  });
  const dispatch = useDispatch();

  const getConsumption = async (
    walletId: string,
    type: 'INCOMING' | 'OUTGOING',
    transactionId?: string
  ) => {
    try {
      setConsumptionLoading(true);
      let data: Record<string, string> = { walletId };
      if (transactionId) {
        data.transactionId = transactionId;
      } else {
        data.transactionGroupId = 'All';
      }
      const response =
        await API.API_Calls.ConsumerMng.getWalletConsumedLimit(data);
      if (response.withError === false) {
        if (parseFloat(response?.totalMonthlyIncomingConsumption) >= 0) {
          const remainingLimit =
            type === 'INCOMING'
              ? response?.totalMonthlyIncomingRemainingLimit
              : response?.totalMonthlyOutgoingRemainingLimit;
          const consumption =
            type === 'INCOMING'
              ? response?.totalMonthlyIncomingConsumption
              : response?.totalMonthlyOutgoingConsumption;
          const total = parseFloat(remainingLimit) + parseFloat(consumption);
          const percent = parseFloat(total) / parseFloat(remainingLimit);
          setLimit({
            ...(response || {}),
            percent: percent * 100,
            remainingLimit: _.max([0, parseFloat(remainingLimit)]),
            total: _.max([0, total]),
            totalDailyOutgoingRemainingLimit: response?.totalDailyOutgoingRemainingLimit === -1 ? 
            response?.totalMonthlyOutgoingRemainingLimit : 
            response?.totalDailyOutgoingRemainingLimit
          });
        }
      } else {
        dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger', true)
        );
      }
    } catch (e) {
      dispatch(SetToast('failed to fetch limits ', 'danger'));
    } finally {
      setTimeout(() => setConsumptionLoading(false), loaderHideDelay || 0);
    }
  };
  return {
    getConsumption,
    limit,
    consumptionLoading,
  };
};
