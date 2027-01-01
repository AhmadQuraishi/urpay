import {useCallback, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {useFocusEffect} from '@react-navigation/native';

import {useSadadBillsData} from 'src/v2/features/sadad/hooks/useSadadBillsData';
import SadadUtils from 'src/v2/features/sadad/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {SadadSavedBillType} from 'src/v2/features/sadad/api/types';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import languageUtil from 'src/util/languageUtil';
import type {MergedBillT} from 'src/v2/features/sadad/util';

export const useScheduleBillsController = () => {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [allBills, setAllBills] = useState<SadadSavedBillType[]>([]);

  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  const getBills = useCallback(
    async (isRefresh: boolean = false) => {
      try {
        !isRefresh && setLoading(true);
        let response = await SadadUtils.GetBillsList(isRefresh);
        setAllBills(
          (response?.body?.sadadBills || []).filter((bill) =>
            SadadUtils.IsRecurringBill(bill as MergedBillT)
          )
        );
      } catch (e: any) {
        console.error({getBillsError: e, message: e?.message});
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        navigation.goBack();
      } finally {
        setLoading(false);
      }
    },
    [dispatch, navigation]
  );

  useFocusEffect(
    useCallback(() => {
      getBills();
    }, [getBills])
  );

  const bills = useMemo(() => {
    return languageUtil.SearchItems(
      allBills,
      search!,
      {
        en: 'billerNameAr',
        ar: 'billerNameEn',
      },
      ['alias', 'billNumber', 'billingAccount'],
      false
    );
  }, [allBills, search]);

  const data = useSadadBillsData(bills);

  const getScheduleConfig = async (id: string) => {
    try {
      setLoading(true);
      const {list} = await SadadUtils.GetScheduleConfig({
        paymentTargetId: id,
        limit: 1,
      });
      return list[0];
    } catch (e: any) {
      console.error({GetScheduleConfigError: e, message: e?.message});
    } finally {
      setLoading(true);
    }
  };

  const onPressBill = useCallback(
    async (_, bill: SadadSavedBillType) => {
      const scheduleConfig = await getScheduleConfig(
        (bill.billNumber || bill.billingAccount)!
      );
      if (scheduleConfig) {
        navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.DETAILS, {
          bill,
        });
      } else {
        navigation.navigate(PrivateRoutes.SADAD.SCHEDULE.CONFIG, {
          bill,
        });
      }
    },
    [navigation]
  );

  return {
    data,
    loading,
    onPressBill,
    setSearch,
  };
};
