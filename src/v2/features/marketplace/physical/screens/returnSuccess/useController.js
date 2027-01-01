// @flow

import {useNavigation, useRoute} from '@react-navigation/core';
import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {Share} from 'react-native';

const useController = () => {
  const navigation = useNavigation();
  const {t} = useTranslation();
  const routeParams = useRoute().params;

  const order = routeParams?.order;

  const goBackToOrderDetailsScreen = useCallback(() => {
    navigation.navigate(MarketPlaceRoutesList.PAST_ORDER_DETAILS, {
      order: order,
      cartEnabled: true,
    });
  }, [navigation, order]);

  const onShare = async () => {
    try {
      await Share.share({
        message: 'this message need to change to be dynamic ',
      });
    } catch (error) {
      console.log('Error:', error?.message);
    }
  };

  return {
    t,
    goBackToOrderDetailsScreen,
    onShare,
  };
};
export default useController;
