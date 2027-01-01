// @flow

import MarketPlaceRoutesList from '../routes/RoutesList';
import { useNavigation } from '@react-navigation/core';
import { useSelector } from 'react-redux';
import { getDMPSplitCartTotalItems } from 'urpay/redux/redux.selectors';
import { useMemo } from 'react';
import { useTheme } from 'src/Theme/useTheme';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { marketplaceNavigate } from '../util';

const useCartButtonHook = (): ({
  onPress: () => any,
  fill: any,
  icon: string,
  iconBgColor: any,
  badge: any | void,
}) => {
  const { AppStylesV2 } = useTheme();
  const navigation = useNavigation();
  const cartTotalItems = useSelector(getDMPSplitCartTotalItems);

  const cartButton = useMemo(() => {
    const qty = cartTotalItems === 0 ? undefined : cartTotalItems;
    return {
      iconName: 'mpCartV2',
      onPress: () => marketplaceNavigate(MarketPlaceRoutesList.CART),
      badge: cartTotalItems === 0 ? undefined : cartTotalItems,
      qty,
      iconFill: AppStylesV2.content_action,
      badgeProps: {
        badge: qty,
        backgroundColor: AppStylesV2.content_action,
        textColor: AppStylesV2.content_inverted,
      },
    };
  }, [cartTotalItems]);

  return cartButton;
};

export default useCartButtonHook;
