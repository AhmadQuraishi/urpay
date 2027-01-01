import {useCallback, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {AVATAR_SIZES} from 'src/v2/components/atoms/avatar/constants';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {
  MOINavigationProp,
  MOIStackParamList,
} from 'src/v2/features/sadadMOI/routes/types';
import MOIUtils, {
  BILLERS_META,
  MOI_BILLERS,
} from 'src/v2/features/sadadMOI/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {
  SadadMOIBillerType,
  SadadMOIServiceItemType,
} from 'src/v2/features/sadadMOI/api/moi.types';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import languageUtil from 'src/util/languageUtil';

export const useMOICategoriesController = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [search, setSearch] = useState('');

  const dispatch = useDispatch();
  const navigation = useNavigation<MOINavigationProp>();
  const route = useRoute<RouteProp<MOIStackParamList, 'SadadMOICategories'>>();
  const {billers, mode} = route.params || {};

  const onGetFields = useCallback(
    async (service: SadadMOIServiceItemType) => {
      return await MOIUtils.onGetServiceFields(service.serviceId, mode);
    },
    [mode]
  );

  const onGetServices = useCallback(
    async (_, biller: SadadMOIBillerType) => {
      try {
        setLoading(true);
        const response = await API.API_Calls.MOIv2.GetSadadMOIBillersController(
          {
            billerId: biller?.billerId,
          }
        );
        if (response.withError) {
          throw response;
        }
        const services = response.body?.services || [];
        if (biller.billerId === MOI_BILLERS.TRAFFIC_VIOLATION) {
          const service = services[0];
          const res = await onGetFields(service);
          res?.fields &&
            navigation.navigate(PrivateRoutes.SADAD_MOI.FORM, {
              mode,
              biller,
              fields: res.fields || [],
              service,
              services,
              isTrafficViolationFlow: true,
            });
        } else {
          navigation.navigate(PrivateRoutes.SADAD_MOI.SERVICES, {
            ...route.params,
            biller,
            services: MOIUtils.GetFilteredDDL({
              mode,
              list: response.body?.services || [],
            }),
          });
        }
      } catch (e: any) {
        console.error({onGetServicesError: e, message: e?.message});
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [dispatch, mode, navigation, onGetFields, route.params]
  );

  const data = useMemo(() => {
    return languageUtil
      .SearchItems(billers || [], search, {
        en: 'billerNameEn',
        ar: 'billerNameAr',
      })
      .map((item) => {
        return {
          id: item.billerId,
          title: languageUtil.GetVariableTranslation({
            en: item.billerNameEn,
            ar: item.billerNameAr,
          }),
          item,
          avatar: {
            size: AVATAR_SIZES.SMALL,
            ...(BILLERS_META[item.billerId] || {}),
          },
        };
      }) as ICellViewProps[];
  }, [billers, search]);

  const fetchData = useCallback(async () => {
    return {
      pagination: false,
      data,
    };
  }, [data]);

  return {
    onGetServices,
    data,
    loading,
    setSearch,
    fetchData,
  };
};
