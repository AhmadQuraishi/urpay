import {Ref, useCallback, useImperativeHandle, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {useFocusEffect} from '@react-navigation/native';

import {useSadadBillsData} from 'src/v2/features/sadad/hooks/useSadadBillsData';
import {TabRef} from 'src/v2/features/sadad/screens/payments/types';
import SadadUtils, {PAYMENT_TYPES} from 'src/v2/features/sadad/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {SadadSavedBillType} from 'src/v2/features/sadad/api/types';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import languageUtil from 'src/util/languageUtil';

import {usePaymentsContext} from 'src/v2/features/sadad/screens/payments/context';

export const useSadadBillsController = (ref: Ref<TabRef>) => {
  const [loading, setLoading] = useState(true);
  const [allBills, setAllBills] = useState<SadadSavedBillType[]>([]);

  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  const {search, filters, sort} = usePaymentsContext();

  const getBills = useCallback(
    async (isRefresh: boolean = false) => {
      try {
        !isRefresh && setLoading(true);
        let response = await SadadUtils.GetBillsList(isRefresh);
        setAllBills(response?.body?.sadadBills || []);
      } catch (e: any) {
        console.error({getBillsError: e, message: e?.message});
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [dispatch]
  );

  useFocusEffect(
    useCallback(() => {
      getBills();
    }, [getBills])
  );

  useImperativeHandle(ref, () => ({
    refresh: () => getBills(true),
  }));

  const bills = useMemo(() => {
    let filtered = allBills;
    if (filtered.length) {
      filtered = SadadUtils.FilterBills({bills: filtered, filters: filters!});
      filtered = SadadUtils.SortBills({...sort!, bills: filtered});
      filtered = languageUtil.SearchItems(
        filtered,
        search!,
        {
          en: 'billerNameAr',
          ar: 'billerNameEn',
        },
        ['alias', 'billNumber', 'billingAccount'],
        false
      );
    }
    return filtered;
  }, [allBills, filters, search, sort]);

  const data = useSadadBillsData(bills);

  const bulkBills = useMemo(
    () =>
      bills.filter(
        (bill) =>
          bill.typeOfPayment === PAYMENT_TYPES.PREPAID ||
          SadadUtils.IsDueBill(bill.billAmount!, bill.typeOfPayment)
      ),
    [bills]
  );

  const dueBills = useMemo(() => {
    const due = SadadUtils.GetDueBills({bills});
    const totalAmount = due.reduce((sum, bill) => {
      sum += parseFloat(bill.billAmount as string);
      return sum;
    }, 0);
    return {list: due, count: due.length, totalAmount};
  }, [bills]);

  const onPayAll = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD.SADAD, {
      screen: PrivateRoutes.SADAD.PAY_BULK_BILLS,
      params: {bills: bulkBills},
    });
  }, [bulkBills, navigation]);

  const onAddBill = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD.SADAD, {
      screen: PrivateRoutes.SADAD.ADD_BILL.CATEGORIES,
    });
  }, [navigation]);

  const onPressBill = useCallback(
    (_, bill: SadadSavedBillType) => {
      navigation.navigate(PrivateRoutes.SADAD.SADAD, {
        screen: PrivateRoutes.SADAD.BILL_DETAILS,
        params: {
          bill,
          provider: SadadUtils.FindProvider(bill.billerId),
        },
      });
    },
    [navigation]
  );

  const emptyViewProps = useMemo(() => {
    if (search) {
      return {
        iconName: 'EssentialsSearch',
        titleKey: {key: 'neopTransactions.Result.Title'},
        subTitleKey: {key: 'neopTransactions.Result.Description'},
      };
    }
    return {
      iconName: 'InvoiceInfo',
      titleKey: {key: 'neoC&P.EmptyS.Title1'},
      subTitleKey: {key: 'neoC&P.EmptyS.Des1'},
      cta: {
        iconName: 'InvoiceV2',
        label: {key: 'AddNewBill.Button'},
        onPress: onAddBill,
      },
    };
  }, [search, onAddBill]);

  return {
    dueBills,
    data,
    loading,
    bulkBills,
    onPayAll,
    onAddBill,
    onPressBill,
    emptyViewProps,
  };
};
