import {useCallback} from 'react';

import {RouteProp, useNavigation, useRoute} from '@react-navigation/core';
import {useDispatch} from 'react-redux';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {Util} from 'src/util';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {
  HOIBillsNavigationProp,
  HOIBillsStackParamList,
} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const colors = [
  '#EEE6FF',
  '#E0F3FF',
  '#FFF1D6',
  '#DCF8E8',
  '#E4EDFF',
  '#E6F8FF',
];

export const useHOIBillsProductsController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<HOIBillsNavigationProp>();
  const route =
    useRoute<
      RouteProp<HOIBillsStackParamList, typeof PrivateRoutes.HOI_BILLS.PRODUCTS>
    >();
  const {country, provider} = route.params;

  const getSubtitle = useCallback((product: any) => {
    if (product.serviceType) {
      return product.serviceType;
    }
    if (product.minAmount && product.maxAmount) {
      return `${Util.Functions.MoneyFormat(product.minAmount)} - ${Util.Functions.MoneyFormat(product.maxAmount)} ${product.currency || ''}`.trim();
    }
    if (product.minAmount) {
      return `${Util.Functions.MoneyFormat(product.minAmount)} ${product.currency || ''}`.trim();
    }
    return '';
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const response = await API.API_Calls.HOIBillsV2.getHoiUtilityProducts({
        supportAccountInquiry: true,
        operatorId: provider.id,
        limit: 150,
        offset: 0,
      });
      if (response.withError) {
        throw response;
      }
      return {
        pagination: false,
        data: (response.body.products || [])
          .filter((product: any) => product?.id && product?.name)
          .map(
            (product: any, index: number) =>
              ({
                id: String(product.id),
                item: {
                  ...product,
                  id: String(product.id),
                  name: String(product.name),
                },
                title: String(product.name),
                subtitle: getSubtitle(product),
                withArrow: true,
                avatar: {
                  size: 'small',
                  text: String(product.name),
                  backgroundColor: colors[index % colors.length],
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
  }, [dispatch, getSubtitle, provider.id]);

  const onItemPress = useCallback(
    (_id: string, item: any) => {
      navigation.navigate(PrivateRoutes.HOI_BILLS.FORM, {
        country,
        provider,
        product: item,
      });
    },
    [country, navigation, provider]
  );

  return {
    fetchData,
    onItemPress,
  };
};
