import { useState, useEffect, useCallback, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { Util } from 'src/util';
import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';

export interface MokafaaData {
  notCustomerFlg?: boolean;
  balance: number;
  loyaltyPointInternalRate: number;
  maxAmountPerTransaction?: {
    currency: string;
    value: number;
  };
  minAmountPerTransaction?: {
    currency: string;
    value: number;
  };
  amount?: number;
}

interface UseMokafaaDataResult {
  mokafaaData: MokafaaData | null;
  isLoading: boolean;
  isMokafaaEntitled: boolean;
  error: string | null;
  conversionRate: number;
  balance: number;
  minAmount: number;
  maxAmount: number;
  refetch: () => void;
}

const useMokafaaData = (
  invalidateCache: boolean = true,
  autoFetch: boolean = true
): UseMokafaaDataResult => {
  const [mokafaaData, setMokafaaData] = useState<MokafaaData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useDispatch();

  const isMokafaaEntitled = useMemo(() => {
    return Util.Functions.IsItemEntitled(
      Util.Constants.ITEM_ENTITLEMENTS.MOKAFAA_POINTS
    ).entitled;
  }, []);

  const fetchMokafaaData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = (await Util.SharedProcess.GetMokafaaData({
        invalidateCache,
      })) as any;

      const { amount: initialAmount, ...rest } = response.data || {};

      const data: MokafaaData = {
        ...rest,
        amount: initialAmount,
      };

      setMokafaaData(data);
    } catch (e: any) {
      const errorMessage = API.getErrorMessage(e.errorCode);
      setError(String(errorMessage));
      dispatch(SetToast(errorMessage, 'danger'));
      throw e;
    } finally {
      setIsLoading(false);
    }
  }, [invalidateCache, dispatch]);

  useEffect(() => {
    if (autoFetch) {
      fetchMokafaaData();
    }
  }, [autoFetch, fetchMokafaaData]);

  // Computed values for convenience
  const conversionRate = mokafaaData?.loyaltyPointInternalRate || 0;
  const balance = mokafaaData?.balance || 0;
  const minAmount = mokafaaData?.minAmountPerTransaction?.value || 0;
  const maxAmount = mokafaaData?.maxAmountPerTransaction?.value || 0;

  const refetch = useCallback(() => {
    if (isMokafaaEntitled) {
      fetchMokafaaData();
    }
  }, [fetchMokafaaData, isMokafaaEntitled]);

  return {
    mokafaaData,
    isLoading,
    error,
    conversionRate,
    isMokafaaEntitled,
    balance,
    minAmount,
    maxAmount,
    refetch,
  };
};

export default useMokafaaData;
