//@flow

import {useState} from 'react';
import {useDispatch} from 'react-redux';
import API from 'urpay/api';
import _ from 'lodash';
import type {GetWalletConsumedLimitResType} from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions';

export const toNumber = (value: any): number => {
  const n = typeof value === 'number' ? value : parseFloat(value);
  return Number.isFinite(n) ? n : 0;
};

// Total allowance for a dimension = consumed + remaining.
// A negative remaining is the backend's "unlimited" sentinel → no finite total.
const computeLimitTotal = (
  consumption: any,
  remainingLimit: any
): number | null =>
  toNumber(remainingLimit) < 0
    ? null
    : toNumber(consumption) + toNumber(remainingLimit);

type LimitCustom = {
  percent: number,
  remainingLimit?: number | null,
  total?: number | null,
  totalDailyOutgoingRemainingLimit?: number | null,
  // Total allowances (consumed + remaining) derived internally per dimension.
  // `null` means the dimension is unlimited.
  totalDailyOutgoingLimit?: number | null,
  totalMonthlyOutgoingLimit?: number | null,
  totalDailyIncomingLimit?: number | null,
  totalMonthlyIncomingLimit?: number | null,
};

type ReturnType = {
  limit: any,
  getConsumption: (
    walletId: string,
    type: 'INCOMING' | 'OUTGOING',
    transactionId?: string
  ) => Promise<void>,
  consumptionLoading: boolean,
};

export const useLimitConsumption = (loaderHideDelay?: number): ReturnType => {
  const [consumptionLoading, setConsumptionLoading] = useState(false);
  const [limit, setLimit] = useState<LimitCustom>({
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
      let data: Record<string, string> = {walletId};
      if (transactionId) {
        data.transactionId = transactionId;
      } else {
        data.transactionGroupId = 'All';
      }
      const response =
        await API.API_Calls.ConsumerMng.getWalletConsumedLimit(data as any);

      if ((response as any).withError === false) {
        const consumption =
          type === 'INCOMING'
            ? response?.totalMonthlyIncomingConsumption
            : response?.totalMonthlyOutgoingConsumption;
        if (consumption >= 0) {
          const remainingLimit =
            type === 'INCOMING'
              ? response?.totalMonthlyIncomingRemainingLimit
              : response?.totalMonthlyOutgoingRemainingLimit;
          const total = (remainingLimit) + (consumption);
          const percent = total > 0 ? (remainingLimit) / (total) : 0;
          const totalDailyOutgoingRemainingLimit = response?.totalDailyOutgoingRemainingLimit === -1 ?
              response?.totalMonthlyOutgoingRemainingLimit :
              response?.totalDailyOutgoingRemainingLimit

          setLimit({
            ...(response || {}),
            percent: percent * 100,
            remainingLimit: _.max([0, (remainingLimit)]),
            total: _.max([0, total]),
            totalDailyOutgoingRemainingLimit,
            totalDailyOutgoingLimit: computeLimitTotal(
              response?.totalDailyOutgoingConsumption,
              response?.totalDailyOutgoingRemainingLimit
            ),
            totalMonthlyOutgoingLimit: computeLimitTotal(
              response?.totalMonthlyOutgoingConsumption,
              response?.totalMonthlyOutgoingRemainingLimit
            ),
            totalDailyIncomingLimit: computeLimitTotal(
              response?.totalDailyIncomingConsumption,
              response?.totalDailyIncomingRemainingLimit
            ),
            totalMonthlyIncomingLimit: computeLimitTotal(
              response?.totalMonthlyIncomingConsumption,
              response?.totalMonthlyIncomingRemainingLimit
            ),
          });
        }
      } else {
        dispatch(
          SetToast(API.getErrorMessage((response as any).errorCode), 'danger', true)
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
