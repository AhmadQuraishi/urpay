import {useCallback, useMemo, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {
  MOINavigationProp,
  MOIStackParamList,
} from 'src/v2/features/sadadMOI/routes/types';
import MOIUtils from 'src/v2/features/sadadMOI/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {SadadMOIServiceItemType} from 'src/v2/features/sadadMOI/api/moi.types';

import languageUtil from 'src/util/languageUtil';

export const useMOIServicesController = () => {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const route = useRoute<RouteProp<MOIStackParamList, 'SadadMOIServices'>>();
  const navigation = useNavigation<MOINavigationProp>();

  const {services, mode} = route.params || {};

  const onGetFields = useCallback(
    async (_, service: SadadMOIServiceItemType) => {
      setLoading(true);
      const response = await MOIUtils.onGetServiceFields(
        service.serviceId,
        mode
      );
      if (response.fields) {
        navigation.navigate(PrivateRoutes.SADAD_MOI.FORM, {
          ...route.params,
          service,
          fields: response.fields,
        });
      }
      setLoading(false);
    },
    [mode, navigation, route.params]
  );

  const data: ICellViewProps[] = useMemo(() => {
    return languageUtil
      .SearchItems(services || [], search, {
        en: 'serviceNameEn',
        ar: 'serviceNameAr',
      })
      .map((item) => {
        return {
          id: item.serviceId,
          title: languageUtil.GetVariableTranslation({
            en: item.serviceNameEn,
            ar: item.serviceNameAr,
          }),
          item,
        };
      });
  }, [search, services]);

  const fetchData = useCallback(async () => {
    return {
      pagination: false,
      data,
    };
  }, [data]);

  return {
    loading,
    setSearch,
    fetchData,
    onGetFields,
  };
};
