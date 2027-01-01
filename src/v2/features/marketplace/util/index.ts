import {AppStylesV2} from 'src/AppV2.style';
import {RootReducer} from 'src/../App';
import {
  MarketplaceProductType,
  ProductSourceType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {CartType, LightShadow} from './types';
import api from 'urpay/api';
import {
  canReorderOldOrder,
  getImageFullPath,
} from 'src/v2/features/marketplace/digital/util';
import AppContext, {IS_GIFT_MODE} from 'urpay/utils/AppContext';
import {
  ClearDMPGiftMode,
  SetDMPGiftMode,
  SetSendGiftAction,
  SetSendStoreGiftAction,
  SetToast,
} from 'urpay/redux/redux.actions';
import {
  addItemToCart,
  addOrIncrementItemQuantity,
  getCart,
  getCartWithCartTotal,
} from 'src/v2/features/marketplace/digital/util/cartUtil';
import {ReducerTypes, SendGiftType, SendStoreGiftType} from 'urpay/redux/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {CommonActions, NavigationProp} from '@react-navigation/core';
import {Util} from 'urpay/utils/index';
import {LabelTranslationType} from 'src/v2/components/atoms/text';

const TRANSLATABLE_LOCATION_NAMES = ['Home', 'Work'];

export const getLocationNameLabel = (
  locationName?: string
): LabelTranslationType => {
  if (locationName && TRANSLATABLE_LOCATION_NAMES.includes(locationName)) {
    return {key: `${locationName}.Tab`};
  }
  return locationName ?? '';
};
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
  is_virtual_product?: number | void | null;
  product_type?: MarketplaceProductType | void | null;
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

export const getActionType = (orderDetails, order) => {
  const sellerStatus = orderDetails?.seller_item_status || '';
  const itemStatus = orderDetails?.item_status || '';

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
  dispatch(SetSendGiftAction({giftTypeKey: 'Store' as SendGiftType}));
  const giftMode = getGiftModeCachedData();
  let storCartSyncedToGift = giftMode?.storCartSyncedToGift ?? false;
  const cart = await getCart();
  if (enteredFromNormalStore) {
    if (!storCartSyncedToGift) {
      await removeGiftCartItems();
      await syncGiftCartWithNormalCart(cart);
      storCartSyncedToGift = true;
    }
  }
  dispatch(
    SetSendStoreGiftAction({enteredFromNormalStore, storCartSyncedToGift})
  );
  AppContext.put(IS_GIFT_MODE, true);
};
export const syncGiftCartWithNormalCart = async (cart) => {
  await Promise.all(
    cart?.items?.map(async (prodItem) => {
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
export const endGiftMode = () => {
  AppContext.put(IS_GIFT_MODE, false);
  const dispatch = RootReducer.dispatch;
  dispatch(SetSendStoreGiftAction({}));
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

export const getIsGiftMode = (fromAPI = true) => {
  const isGiftMode = AppContext.get(IS_GIFT_MODE) ?? false;
  if (fromAPI) {
    return isGiftMode ? {gift_cart: '1'} : null;
  }
  return isGiftMode;
};

export const getGiftModeCachedData = () => {
  const giftMode: SendStoreGiftType = RootReducer.getState()?.sendStoreGift;
  return giftMode;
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
      startGiftMode(true);
      navigation.navigate(PrivateRoutes.GIFT.INTRO, {
        screen: PrivateRoutes.GIFT.CONTACT_SELECTION,
        params: {enteredFromNormalStore: true},
      });
    }
  }
};

export const marketplaceNavigate = (route: string, params?: any) => {
  const navigation = AppContext.getNavigationRef();
  if (navigation) {
    navigation.navigate(PrivateRoutes.DASHBOARD.MP_NAVIGATION, {
      screen: route,
      params,
    });
  }
};

export const getCategories = async ({
  mainMenu = false,
  productSourceType,
  selectedCategoryId,
  limit = 50,
}: {
  mainMenu?: boolean;
  productSourceType?: ProductSourceType;
  selectedCategoryId?: string;
  limit?: number;
}) => {
  try {
    const dispatch = RootReducer.dispatch;
    const {giftMode}: ReducerTypes = RootReducer.getState()?.DMPGifts;
    const apiCategories = await api.API_Calls.Store.getCategories({
      pageSize: limit,
      productSourceType: productSourceType,
    }).catch((e) => e);

    if (apiCategories?.withError !== false) {
      dispatch(
        SetToast(api.getErrorMessage(apiCategories.errorCode), 'danger')
      );
      //   if (categories.some((item) => item.placeholder)) {
      //     setCategories([]);
      //   }
      return [];
    }
    let modifiedItems = apiCategories?.body?.map?.((item) => {
      const image = item?.custom_attributes?.find?.(
        (attr) => attr?.attribute_code === 'image'
      )?.value;
      const isVirtual =
        item?.custom_attributes?.find?.(
          (attr) => attr?.attribute_code === 'is_virtual'
        )?.value === '1';
      return {
        ...item,
        image: image ? getImageFullPath(image) : null,
        image_path: image ? getImageFullPath(image) : null,
        isVirtual,
      };
    });
    if (
      giftMode?.isGiftMode &&
      giftMode?.giftType !== MarketplaceProductType.Configurable
    ) {
      const isVirtual = giftMode?.giftType === MarketplaceProductType.Virtual;
      modifiedItems = modifiedItems.filter(
        (item) => item.isVirtual === isVirtual
      );
    }
    if (mainMenu) {
      modifiedItems = modifiedItems?.filter(
        (mainItems) => mainItems.include_in_menu === true
      );
    }
    if (productSourceType) {
      modifiedItems = modifiedItems.filter(
        (item) =>
          item?.isVirtual ===
            (productSourceType === ProductSourceType.Digital) &&
          item?.level === 3
      );
    }
    if (selectedCategoryId) {
      const categories = modifiedItems?.filter(
        (mainItems) =>
          mainItems.level === 3 &&
          mainItems.parent_id === Number(selectedCategoryId)
      );

      if (categories.length > 0) {
        modifiedItems = categories;
      }
    }
    return limit ? modifiedItems?.slice?.(0, limit) : modifiedItems;
  } catch (e) {}
};

export const getIsPhysicalEnabled = () => {
  const isPhysicalEnabled =
    Util.Functions.IsItemEntitled(
      Util.Constants.ITEM_ENTITLEMENTS.PHYSICAL_MARKET_PLACE
    )?.entitled ?? false;
  return isPhysicalEnabled;
};
