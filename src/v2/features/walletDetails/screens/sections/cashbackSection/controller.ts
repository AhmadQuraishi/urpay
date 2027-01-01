import {useCallback, useEffect, useMemo, useState} from 'react';
import API from 'urpay/api';
import {handleCashbackResponse} from '../../../utils/handleCashback';
import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import {useTheme} from 'src/Theme/useTheme';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import { CashbackApi } from '../../../apis/types';

const useController = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation<any>();
  const walletDetails = useSelector(getUserWallets);

  const [data, setData] = useState<{
    list: IKeyValViewProps[];
    total: number;
  }>({
    list: [],
    total: 0,
  });

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      setIsError(false);
      const response: CashbackApi =
        await API.API_Calls.Transfers.walletCashbackMonthly({
          walletId: walletDetails?.[0]?.id,
        });

      const handelResponse = handleCashbackResponse(
        response.body.monthlyCashback,
        AppStylesV2,
      );
      setData({
        list: handelResponse,
        total: response.body.totalCashbackAmount,
      });
    } catch (e) {
      console.error(' API.API_Calls.Transfers.walletCashbackMonthly :: ', e);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, [walletDetails, AppStylesV2]);

  const navToDetails = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.CASHBACK_DETAILS, {
      data: data,
    });
  }, [data, navigation]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {data, isLoading, isError, navToDetails, retry: fetchData};
};

export default useController;
