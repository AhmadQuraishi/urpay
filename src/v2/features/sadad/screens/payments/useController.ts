import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useMMKVNumber, useMMKVString} from 'react-native-mmkv';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/core';

import {FiltersRef} from 'src/v2/features/sadad/screens/payments/components/filters';
import {TabRef} from 'src/v2/features/sadad/screens/payments/types';
import {SortT} from 'src/v2/features/sadad/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {mmkvStorage} from 'src/hooks';
import {Util} from 'src/util';

type PaymentsRouteParams = {
  Payments: {index?: number};
};

export const usePaymentController = () => {
  const route = useRoute<RouteProp<PaymentsRouteParams, 'Payments'>>();
  const requestedTab = route?.params?.index;

  const [activeTab, setActiveTab] = useState(requestedTab ?? 0);
  const [sort, setSort] = useState<SortT>();
  const [filters, setFilters] = useState<string[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const [isMokafaGift = 'true'] = useMMKVString(
    Util.Constants.MMKV_KEYS.SADAD_MOKAFA_GIFT,
    mmkvStorage
  );

  const isMokafaBanner = useMemo(() => {
    const isMokafaGiftEntitled = Util.Functions.IsItemEntitled(
      Util.Constants.ITEM_ENTITLEMENTS.SADAD_MOKAFA_GIFT
    ).entitled;
    return isMokafaGiftEntitled && isMokafaGift === 'true';
  }, [isMokafaGift]);

  const [billsCount] = useMMKVNumber('sadadDueBillsCount', mmkvStorage);
  const [violationsCount] = useMMKVNumber('TFBillsCount', mmkvStorage);

  const tabRef = useRef<TabRef>(null);

  const navigation = useNavigation<any>();

  const filtersRef = useRef<FiltersRef>(null);

  const onApplyFilters = useCallback((s: SortT | undefined, f: string[]) => {
    setSort(s);
    setFilters(f);
    filtersRef.current?.close();
  }, []);

  const onSetTab = useCallback(({index}: {index: number}) => {
    setRefreshing(false);
    setActiveTab(index);
  }, []);

  useEffect(() => {
    if (requestedTab === undefined) {
      return;
    }
    onSetTab({index: requestedTab});
    navigation.setParams?.({index: undefined});
  }, [requestedTab, onSetTab, navigation]);

  const onOpenFilters = useMemo(() => {
    if (activeTab === 0) {
      return () => filtersRef.current?.open();
    }
  }, [activeTab]);

  const isHidden = useMemo(() => {
    if (activeTab === 0) {
      return false;
    }
    return true;
  }, [activeTab]);

  const onAddBill = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD.SADAD, {
      screen: PrivateRoutes.SADAD.ADD_BILL.CATEGORIES,
    });
  }, [navigation]);

  const onScheduleBills = useCallback(() => {
    navigation.navigate(PrivateRoutes.SADAD.SADAD, {
      screen: PrivateRoutes.SADAD.SCHEDULE.DASHBOARD,
    });
  }, [navigation]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await tabRef.current?.refresh();
    setRefreshing(false);
  }, []);

  const tabs = useMemo(() => {
    return [
      {
        label: {key: 'Sadad.Tab'},
        count: billsCount || 0,
        payload: {
          index: 0,
        },
        selectedIcon: {
          iconName: 'SadadLogo',
        },
      },
      {
        label: {key: 'InternationalSadad.Tab'},
        payload: {
          index: 1,
        },
        selectedIcon: {
          iconName: 'Premium#World',
        },
      },
      {
        label: {key: 'Traffic.Tab'},
        count: violationsCount || 0,
        payload: {index: 2},
        selectedIcon: {
          iconName: 'InvoiceInfo',
        },
      },
    ];
  }, [billsCount, violationsCount]);

  return {
    refreshing,
    activeTab,
    tabs,
    sort,
    filters,
    tabRef,
    filtersRef,
    onRefresh,
    onSetTab,
    onAddBill,
    onApplyFilters,
    onScheduleBills,
    onOpenFilters,
    isMokafaBanner,
    isActive: !!(sort?.sortBy || filters?.length),
    isHidden,
  };
};
