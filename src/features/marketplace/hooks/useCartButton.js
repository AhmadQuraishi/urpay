// @flow

import MarketPlaceRoutesList from '../routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import {useSelector} from 'react-redux';
import {getDMPSplitCartTotalItems} from 'urpay/redux/redux.selectors';
import {useMemo} from 'react';
import {useTheme} from 'src/Theme/useTheme';

const useCartButtonHook = (): ({
  onPress: () => any,
  fill: any,
  icon: string,
  iconBgColor: any,
  badge: any | void,
}) => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const cartTotalItems = useSelector(getDMPSplitCartTotalItems);

  const cartButton = useMemo(() => {
    return {
      icon: 'Cart',
      fill: AppStylesV2.content_inverted,
      iconBgColor: AppStylesV2.background_light_10,
      onPress: () => navigation.navigate(MarketPlaceRoutesList.CART),
      badge: cartTotalItems === 0 ? undefined : cartTotalItems,
    };
  }, [cartTotalItems]);

  return cartButton;
};

export default useCartButtonHook;
