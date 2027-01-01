import {useCallback, useEffect, useMemo, useState} from 'react';
import {useNavigation} from '@react-navigation/core';

import {SadadNavigationProp} from 'src/v2/features/sadad/routes/types';
import SadadUtils from 'src/v2/features/sadad/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'src/util/languageUtil';

export const useBillCategoriesController = () => {
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  const {AppStylesV2} = useTheme();

  const navigation = useNavigation<SadadNavigationProp>();

  useEffect(() => {
    getProviders();
  }, []);

  const getProviders = async () => {
    setLoading(true);
    await SadadUtils.GetProviders();
    setLoading(false);
  };

  const onPressService = useCallback(
    (serviceType: string) => {
      const list = SadadUtils.Providers.filter(
        (provider) => provider.serviceTypeEn === serviceType
      );
      navigation.navigate(PrivateRoutes.SADAD.ADD_BILL.BILLERS, {
        billers: list,
      });
    },
    [navigation]
  );

  const list = useMemo(() => {
    return languageUtil.SearchItems(
      SadadUtils.Providers || [],
      search,
      {
        en: 'serviceTypeEn',
        ar: 'serviceTypeAr',
      },
      ['billerId', 'billerName']
    );
  }, [search]);

  const data = useMemo(() => {
    return SadadUtils.GroupBillersByService(AppStylesV2, list);
  }, [AppStylesV2, list]);

  const fetchData = useCallback(async () => {
    return {
      pagination: false,
      data,
    };
  }, [data]);

  return {
    fetchData,
    loading,
    setSearch,
    onPressService,
  };
};
