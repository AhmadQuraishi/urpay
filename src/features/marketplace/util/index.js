// @flow

import {AppStylesV2} from 'src/AppV2.style';
import {RootReducer} from '../../../../App';
import {
  MarketplaceProductType,
  ProductSourceType,
} from '../api/marketplace.types';
import {CartType, LightShadow} from './types';
import api from 'urpay/api';
import {canReorderOldOrder} from 'src/features/marketplace/digital/util';
import AppContext, {IS_GIFT_MODE} from 'urpay/utils/AppContext';
import {ClearDMPGiftMode, SetDMPGiftMode} from 'urpay/redux/redux.actions';
import {
  addItemToCart,
  addOrIncrementItemQuantity,
  getCart,
  getCartWithCartTotal,
} from '../digital/util/cartUtil';
import {ReducerTypes} from 'urpay/redux/types';
import {PrivateRoutes} from 'src/routes/RoutesList';
import MarketPlaceRoutesList from '../routes/RoutesList';
export function looseEqual(obj1: any, obj2: any): boolean {
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') {
    return (obj1?.toString?.() ?? obj1) === (obj2?.toString?.() ?? obj2);
  }

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) {
    return false;
  }
  return keys1.every((key) => key in obj2 && looseEqual(obj1[key], obj2[key]));
}

export function getProductSourceType({
  is_virtual_product,
  product_type,
}: {
  is_virtual_product?: number | void | null,
  product_type?: MarketplaceProductType | void | null,
}): void | ProductSourceType {
  const checkIsVirtualValue = () => {
    if (is_virtual_product?.toString?.() === '1') {
      return ProductSourceType.Digital;
    } else if (is_virtual_product?.toString?.() === '0') {
      return ProductSourceType.Physical;
    }
    return undefined;
  };

  if (product_type) {
    switch (product_type) {
      case MarketplaceProductType.Configurable:
        return checkIsVirtualValue();
      case MarketplaceProductType.Simple:
        return ProductSourceType.Physical;
      case MarketplaceProductType.Virtual:
        return ProductSourceType.Digital;
    }
  }
  return checkIsVirtualValue();
}

export const setDeliveryAddressHeaders = async (): Promise<void> => {
  try {
    const {UserWallets} = RootReducer.getState() || {};
    const walletId = UserWallets[0]?.id;
    if (walletId) {
      const defaultDeliveryAddress =
        await api.API_Calls.Store.mpGetDefaultDeliveryAddress({
          walletNumber: walletId,
        }).catch((e) => e);
      const {hasDefaultDeliveryAddress, latitude, longitude} =
        defaultDeliveryAddress?.body ?? {};
      if (hasDefaultDeliveryAddress && latitude && longitude) {
        api.setHeaderData({
          XDeliveryLat: latitude,
          XDeliveryLon: longitude,
        });
      }
    }
  } catch (e) {
    return Promise.reject(e);
  }
};

export const lightShadow = ({
  shadowOpacity = 1,
  elevation = 2,
  shadowRadius = 5,
  width = 0,
  height = 1,
  shadowColor = AppStylesV2.background_dark_5,
}: LightShadow = {}) => {
  return {
    shadowOpacity,
    elevation,
    shadowRadius,
    shadowOffset: {
      width,
      height,
    },
    shadowColor,
  };
};

export const isRefunded = (status) => {
  status && /refund/i.test(status);
};
export const isReturnInProgress = (status) =>
  status && /return.*progress|progress.*return/i.test(status);

export const isReturnRejected = (returnRejected) =>
  returnRejected === true ||
  returnRejected === 'true' ||
  (typeof returnRejected === 'string' && /true/i.test(returnRejected));

export const getActionType = (orderDetails, order, isHelpCenterRoute) => {
  const sellerStatus = orderDetails?.seller_item_status || '';
  const itemStatus = orderDetails?.item_status || '';

  if (isHelpCenterRoute) return 'multiSelection';
  if (
    (sellerStatus === '' &&
      (itemStatus?.toLowerCase() === 'refunded' ||
        itemStatus?.toLowerCase() === 'returned')) ||
    sellerStatus?.toLowerCase() === 'refunded' ||
    sellerStatus?.toLowerCase() === 'returned'
  ) {
    return 'refunded';
  }
  if (
    isReturnRejected(orderDetails?.return_rejected) ||
    isReturnInProgress(sellerStatus) ||
    isReturnInProgress(itemStatus)
  ) {
    return 'returnStatus';
  }

  return canReorderOldOrder(order) ? 'reorder' : 'none';
};

export const getStatusType = (orderDetails) => {
  if (isReturnRejected(orderDetails?.return_rejected)) {
    return 'return rejected';
  }

  const status =
    orderDetails?.seller_item_status || orderDetails?.item_status || '';
  if (isReturnInProgress(status)) {
    return 'return submitted';
  }

  return '';
};

export const startGiftMode = async (
  enteredFromNormalStore: boolean = false
) => {
  const dispatch = RootReducer.dispatch;
  AppContext.put(IS_GIFT_MODE, true);
  const {giftMode}: ReducerTypes = RootReducer.getState()?.DMPGifts;
  if (enteredFromNormalStore) {
    if (!(giftMode?.storCartSyncedToGift ?? false)) {
      await removeGiftCartItems();
      await syncGiftCartWithNormalCart();
    }
  } else {
    await dispatch(
      SetDMPGiftMode({
        isGiftMode: true,
        giftType: MarketplaceProductType.Virtual,
        isVirtual: true,
        enteredFromNormalStore,
      })
    );
    getCart();
  }
};
export const syncGiftCartWithNormalCart = async () => {
  const dispatch = RootReducer.dispatch;
  const {giftMode}: ReducerTypes = RootReducer.getState()?.DMPGifts;
  await dispatch(
    SetDMPGiftMode({
      ...giftMode,
      storCartSyncedToGift: true,
    })
  );
  const checkOutData = giftMode?.checkOutData;
  await Promise.all(
    checkOutData?.products?.map(async (prodItem) => {
      await addItemToCart({
        sku: prodItem?.sku,
        cart: undefined,
        quantity: prodItem?.qty,
        showErrorToast: false,
        cartType: CartType.Gift,
      });
    }) || []
  );
};
export const endGiftMode = (clearFullData: boolean = false) => {
  const dispatch = RootReducer.dispatch;
  AppContext.put(IS_GIFT_MODE, false);
  if (clearFullData) {
    dispatch(ClearDMPGiftMode());
  } else {
    const {giftMode} = RootReducer?.getState()?.DMPGifts;
    dispatch(
      SetDMPGiftMode({
        ...giftMode,
        isGiftMode: false,
      })
    );
  }
};

export const removeGiftCartItems = async () => {
  const cartData = await api.API_Calls.Store.getDMPSplitCartDetails({
    isGiftCart: true,
  }).catch((e) => {
    return null;
  });
  const items = cartData?.body?.items;
  if (items?.length > 0) {
    await items.map(async (item) => {
      await api.API_Calls.Store.updateRemoveDMPSplitCart({
        itemId: item?.item_id,
        purpose: 'removeCartItem',
        isGiftCart: true,
      });
    });
  }
};

export const getGiftMode = () => {
  const isGiftMode = AppContext.get(IS_GIFT_MODE, true) ?? false;
  return isGiftMode ? {gift_cart: '1'} : null;
};

export const navigateFromContactInGift = (
  navigation = undefined,
  routeParams,
  recieverDetails = undefined
) => {
  if (recieverDetails) {
    const dispatch = RootReducer.dispatch;
    const {giftMode} = RootReducer?.getState()?.DMPGifts;
    dispatch(
      SetDMPGiftMode({
        ...giftMode,
        recieverDetails,
      })
    );
  }
  if (navigation) {
    if (routeParams?.isGiftLandingPage) {
      navigation.navigate(PrivateRoutes.DASHBOARD.DMP_CONTAINER, {
        screen: MarketPlaceRoutesList.MARKETPLACE_MAIN_PAGE,
      });
    } else if (routeParams?.editFromCheckOut) {
      navigation.navigate(MarketPlaceRoutesList.MARKETPLACE_CHECKOUT, {
        isGift: true,
      });
    } else {
      navigation.navigate(MarketPlaceRoutesList.DIGITAL.GIFT_SELECT_CARD);
    }
  }
};
