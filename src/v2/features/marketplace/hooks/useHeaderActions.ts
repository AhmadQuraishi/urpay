import {useMemo} from 'react';
import {Action} from 'src/v2/components/molecules/screenHeader';
import {
  getIsGiftMode,
  marketplaceNavigate,
} from 'src/v2/features/marketplace/util';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {getDMPSplitCartTotalItems} from 'urpay/redux/redux.selectors';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
const useHeaderActions = (
  rightActionsTypes?: Array<
    'cart' | 'wishlist' | 'orderHistory' | 'raiseDispute'
  >
) => {
  const {AppStylesV2} = useTheme();
  const iconSize = 24;
  const isGiftMode = getIsGiftMode();
  const globalStyle = {
    style: {paddingHorizontal: 6, paddingVertical: 6},
  };
  const navigation = useNavigation<any>();
  const cartTotalItems = useSelector(getDMPSplitCartTotalItems);
  const rightActions: Action[] = useMemo(() => {
    if (!rightActionsTypes || rightActionsTypes.length === 0) {
      return [];
    }

    const actionList: Action[] = [];
    rightActionsTypes.forEach((item) => {
      switch (item) {
        case 'cart':
          const qty = cartTotalItems === 0 ? undefined : cartTotalItems;
          actionList.push({
            iconName: 'mpCartV2',
            onPress: () => {
              if (isGiftMode) {
                navigation.navigate(PrivateRoutes.GIFT.STORE_CART);
              } else {
                marketplaceNavigate(MarketPlaceRoutesList.CART);
              }
            },
            iconFill: AppStylesV2.content_action,
            iconSize,
            ...globalStyle,
            badgeProps: {
              badge: qty,
              backgroundColor: AppStylesV2.content_action,
              textColor: AppStylesV2.content_inverted,
            },
          });
          break;
        case 'wishlist':
          actionList.push({
            iconName: 'mpHeartV2',
            onPress: () => {
              marketplaceNavigate(MarketPlaceRoutesList.WISHLIST);
            },
            iconSize,
            ...globalStyle,
            iconFill: AppStylesV2.content_action,
          });
          break;
        case 'orderHistory':
          actionList.push({
            iconName: 'mpBoxV2',
            onPress: () => {
              marketplaceNavigate(MarketPlaceRoutesList.PAST_ORDERS);
            },
            iconSize,
            ...globalStyle,
            iconFill: AppStylesV2.content_action,
          });
          break;
        case 'raiseDispute':
          actionList.push({
            iconName: 'mpHeadphoneV2',
            onPress: () => {
              navigation.navigate(
                PrivateRoutes.HELP_AND_SUPPORT.HELP_AND_SUPPORT
              );
            },
            iconSize,
            ...globalStyle,
            iconFill: AppStylesV2.content_action,
          });
          break;
      }
    });

    return actionList;
  }, [rightActionsTypes, AppStylesV2.content_action, cartTotalItems]);

  return {rightActions};
};

export default useHeaderActions;
