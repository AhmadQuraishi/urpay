import {useCallback} from 'react';

import {RouteProp, useNavigation, useRoute} from '@react-navigation/core';
import {useDispatch} from 'react-redux';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {
  HOIBillsNavigationProp,
  HOIBillsStackParamList,
} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export const useHOIBillsProvidersController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<HOIBillsNavigationProp>();
  const route =
    useRoute<
      RouteProp<
        HOIBillsStackParamList,
        typeof PrivateRoutes.HOI_BILLS.PROVIDERS
      >
    >();
  const {country} = route.params;

  const fetchData = useCallback(async () => {
    try {
      const response = await API.API_Calls.HOIBillsV2.getHoiUtilityOperators({
        countryIsoCode: country.countryCode,
        limit: 150,
        offset: 0,
      });
      if (response.withError) {
        throw response;
      }
      return {
        pagination: false,
        data: (response?.body.operators || [])
          .filter((operator: any) => operator?.id && operator?.name)
          .map(
            (operator: any) =>
              ({
                id: String(operator.id),
                item: {
                  ...operator,
                  id: String(operator.id),
                  name: String(operator.name),
                },
                title: String(operator.name),
                withArrow: true,
                avatar: {
                  size: 'small',
                  imageName: operator.logoUrl,
                  sourceType: 'image',
                  backgroundColor: 'transparent',
                  withBgColor: false,
                },
              }) as ICellViewProps
          ),
      };
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return {
        pagination: false,
        data: [],
      };
    }
  }, [country.countryCode, dispatch]);

  const onItemPress = useCallback(
    (_id: string, item: any) => {
      navigation.navigate(PrivateRoutes.HOI_BILLS.PRODUCTS, {
        country,
        provider: item,
      });
    },
    [country, navigation]
  );

  return {
    fetchData,
    onItemPress,
  };
};
