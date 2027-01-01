import {
  MarketplaceProductType,
  ERROR_CODE_CART_EMPTY,
  ProductListSortBy,
  type DMPCartResponse,
  type DMPCartTotalResponse,
  type DigitalCartProduct,
} from 'src/v2/features/marketplace/api/marketplace.types';

import * as React from 'react';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/core';
import { useDispatch, useSelector } from 'react-redux';
import { SetIsTabsShowing } from 'urpay/redux/redux.actions';
import api from 'urpay/api';
import { SetToast } from 'src/redux/redux.actions/setToast';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {
  CART_ASYNC_STORAGE_KEY,
  getUnavailableAndInsufficientItemsFromStorage,
  navigateToDMPLanding,
  navigateToProductListing,
} from 'src/v2/features/marketplace/digital/util';
import {
  addItemToCart,
  addOrIncrementItemQuantity,
  getCartWithCartTotal,
} from 'src/v2/features/marketplace/digital/util/cartUtil';
import { initialPlaceHolders } from 'src/v2/features/marketplace/digital/util';
import { MarketplaceListingTemplate } from 'src/v2/features/marketplace/digital/util/types';
import useCartButton from 'src/v2/features/marketplace/hooks/useCartButton';
import AppContext from 'urpay/utils/AppContext';
import useDefaultDeliveryAddress from 'src/v2/features/marketplace/physical/hooks/useDefaultDeliveryAddress';
import { GetProductListConfig } from 'src/v2/features/marketplace/api/marketplace.types';

import {
  getIsGiftMode,
  startGiftMode,
} from 'src/v2/features/marketplace/util/index';
import { Action } from 'src/v2/components/molecules/screenHeader';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { CartType } from 'src/v2/features/marketplace/util/types';
import { InfoModelRef } from 'src/v2/components/templates/sheets/infoModal';

interface RouteParams {
  buyNow?: boolean;
}

const useController = () => {
  const [cartWithTotal, setCartWithTotal] = React.useState<{
    cart: DMPCartResponse | void;
    cartTotal: DMPCartTotalResponse | void;
  } | null>(null);
  const isGiftMode = getIsGiftMode(false);
  const [isUpdateCartLoading, setIsUpdateCartLoading] =
    React.useState<boolean>(false);
  const [updatingItemId, setUpdatingItemId] = React.useState<number | null>(
    null
  );
  const route = useRoute<RouteProp<{ params: RouteParams }, 'params'>>();
  const isBuyNow = route?.params?.buyNow ?? false;
  const [showEmptyView, setShowEmptyView] = useState<boolean>(false);

  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const insufficientItems = React.useRef<Array<any> | null>(null);
  const unavailableItems = React.useRef<Array<any> | null>(null);
  const removeItemModalRef = React.useRef<InfoModelRef>(null);
  const itemIdToRemove = React.useRef<number | null>(null);
  const itemsToUpdateQuantities = React.useRef<{ itemId: number } | null>(null);
  const updateItemQuantityDebounce = React.useRef<TimeoutID | null>(null);
  const [isVirtual, setIsVirtual] = React.useState(false);
  const { badge } = useCartButton();
  const { cart, cartTotal } = cartWithTotal ?? {};
  const { hasDefaultDeliveryAddress } = useDefaultDeliveryAddress();

  const bestSellerConfiguration: GetProductListConfig[] = useMemo(() => {
    return [
      {
        pageSize: 2,
        filterOn: ProductListSortBy.Price,
        productType: MarketplaceProductType.Virtual,
        sortOrder: 'ASC',
        bestSellerRankFrom: '1',
      },
      {
        pageSize: 3,
        filterOn: ProductListSortBy.Price,
        productType: isGiftMode
          ? MarketplaceProductType.Virtual
          : MarketplaceProductType.Simple,
        sortOrder: 'ASC',
        bestSellerRankFrom: '1',
      },
    ];
  }, []);

  const categoriesIds = useMemo(() => {
    if (!Array.isArray(cart?.items)) {
      return null;
    }
    const ids = cart.items.flatMap(
      (item: DigitalCartProduct) =>
        item?.extension_attributes?.categories?.map(
          (category) => category.id
        ) ?? []
    );
    return [...new Set(ids)].sort((a, b) => a - b).join(',');
  }, [cart?.items]);

  const itemsSku = useMemo(() => {
    if (!Array.isArray(cart?.items)) {
      return null;
    }
    return cart.items
      .map((item: DigitalCartProduct) => item?.sku ?? '')
      .sort()
      .join(',');
  }, [cart?.items]);

  const youMayAlsoLikeConfiguration = useMemo(() => {
    if (!(itemsSku && categoriesIds)) {
      return undefined;
    }
    return {
      pageSize: 5,
      productType: isGiftMode
        ? MarketplaceProductType.Virtual
        : [MarketplaceProductType.Virtual, MarketplaceProductType.Simple],
      sortOrder: 'ASC',
      categoryId: categoriesIds,
      skuNotIn: itemsSku,
      bestSellerRankFrom: '1',
    };
  }, [itemsSku, categoriesIds, isGiftMode]);

  React.useEffect(() => {
    getUnavailableAndInsufficientItems();
    getCart();
  }, [badge]);

  useFocusEffect(
    React.useCallback(() => {
      dispatch(SetIsTabsShowing(false));
      api.API_Calls.Store.removePromoCode({}).catch((e) => {
        console.log('cart removePromoCode error', e);
      });
    }, [dispatch])
  );

  const getUnavailableAndInsufficientItems = async () => {
    const unavailableAndInsufficientItems =
      await getUnavailableAndInsufficientItemsFromStorage();

    if (unavailableAndInsufficientItems.unavailableItems) {
      unavailableItems.current =
        unavailableAndInsufficientItems.unavailableItems;
    } else {
      unavailableItems.current = null;
    }
    if (unavailableAndInsufficientItems.insufficientItems) {
      insufficientItems.current =
        unavailableAndInsufficientItems.insufficientItems;
    } else {
      insufficientItems.current = null;
    }
  };

  const getCart = React.useCallback(async () => {
    try {
      setIsUpdateCartLoading(true);
      setShowEmptyView(false);
      const response = await getCartWithCartTotal(
        isBuyNow ? CartType.BuyNow : CartType.Normal
      ); // cartType
      setIsVirtual(response?.cart?.is_virtual);
      if (response?.cart && response?.cartTotal) {
        setCartWithTotal({
          cart: response.cart,
          cartTotal: response.cartTotal,
        });
      } else {
        setCartWithTotal(null);
        setShowEmptyView(true);
        AppContext.delete(
          CART_ASYNC_STORAGE_KEY.REORDER_UNAVAILABLE_ITEMS,
          true
        );
        AppContext.delete(
          CART_ASYNC_STORAGE_KEY.REORDER_INSUFFICIENT_ITEMS,
          true
        );
      }
      setIsUpdateCartLoading(false);
    } catch (e) {
      setIsUpdateCartLoading(false);
      if (e.errorCode === ERROR_CODE_CART_EMPTY) {
        setShowEmptyView(true);
        AppContext.delete(
          CART_ASYNC_STORAGE_KEY.REORDER_UNAVAILABLE_ITEMS,
          true
        );
        AppContext.delete(
          CART_ASYNC_STORAGE_KEY.REORDER_INSUFFICIENT_ITEMS,
          true
        );
      }
    }
  }, []);

  const removeCartItem = React.useCallback(async () => {
    try {
      if (itemIdToRemove.current) {
        setCartWithTotal(null);
        const res = await api.API_Calls.Store.updateRemoveDMPSplitCart({
          itemId: itemIdToRemove.current,
          purpose: 'removeCartItem',
          isGiftCart: isGiftMode,
        });
        if (res) {
          await getCart();
        }
      }
    } catch (e) {
      console.error(e);
      dispatch(SetToast(t('cart.errors.3'), 'danger'));
    }
  }, []);

  const productList: any[] = React.useMemo(() => {
    if (!cart) {
      return initialPlaceHolders.slice(0, 1);
    }
    if (!Array.isArray(cart?.items) || cart.items?.length < 1) {
      return [];
    }
    return [
      ...[...cart.items].sort((a, b) => a.item_id - b.item_id),
      ...(unavailableItems.current?.map((item) => ({
        name: item.name,
        image_url: item.image_url,
        unavailable: true,
      })) ?? []),
    ];
  }, [cart?.items]);

  const addMoreItemsButton: Action = React.useMemo(() => {
    return {
      label: { key: 'AddMoreItems.Button' },
      onPress: () => {
        navigateToDMPLanding();
      },
    };
  }, []);

  const onCustomizeYourGift = React.useCallback(() => {
    startGiftMode(true);
    navigation.popToTop();
    navigation.navigate(PrivateRoutes.GIFT.GIFT_CATEGORY, {
      enteredFromNormalStore: true,
    });
  }, [navigation]);
  const onConfirmLocation = React.useCallback(() => {
    if (!cartWithTotal) {
      return;
    }
    try {
      if (isVirtual) {
        navigation.navigate(MarketPlaceRoutesList.MARKETPLACE_CHECKOUT, {
          products: cart?.items,
          cartTotal: { total: cartTotal?.grand_total ?? 0 },
        });
      } else {
        if (hasDefaultDeliveryAddress === true) {
          navigation.navigate(
            MarketPlaceRoutesList.PHYSICAL.PHYSICAL_MANAGE_DELIVERY_ADDRESSES,
            {
              products: cart?.items,
              cartTotal: { total: cartTotal?.grand_total ?? 0 },
            }
          );
        } else {
          navigation.navigate(
            MarketPlaceRoutesList.PHYSICAL.PHYSICAL_ADD_DELIVERY_ADDRESS,
            {
              products: cart?.items,
              cartTotal: { total: cartTotal?.grand_total ?? 0 },
            }
          );
        }
      }
    } catch (e) {
      console.log(e);
    }
  }, [
    cartWithTotal,
    isVirtual,
    navigation,
    cart?.items,
    cartTotal?.grand_total,
    hasDefaultDeliveryAddress,
  ]);

  const primaryButton: Action = React.useMemo(() => {
    if (isGiftMode) {
      return {
        label: { key: 'CustomizeGift.Label' },
        onPress: onCustomizeYourGift,
        disabled: isUpdateCartLoading,
      };
    }
    return {
      label: { key: 'GoToCheckout.Button' },
      onPress: onConfirmLocation,
      disabled: isUpdateCartLoading,
    };
  }, [isGiftMode, isUpdateCartLoading, onConfirmLocation, onCustomizeYourGift]);

  const goToLanding = React.useCallback(() => {
    if (isGiftMode) {
      navigation.canGoBack() && navigation.goBack();
    } else {
      navigateToDMPLanding(navigation);
    }
  }, [navigation]);

  const showRemoveItemModal = React.useCallback((itemId: number) => {
    itemIdToRemove.current = itemId;
    removeItemModalRef.current?.open?.();
  }, []);

  const onItemQuantityLocallyChanged = React.useCallback(
    (itemId: number, newQty: number) => {
      if (!cart || !cartTotal) {
        return;
      }

      const updateItemQty = ({
        items,
        items_qty,
      }: {
        items: [{ item_id: number; qty: number }];
        items_qty: number;
      }) => {
        const item = items?.find?.((_item) => _item.item_id === itemId);
        const restItems = items?.filter((_item) => _item.item_id !== itemId);
        let totalItemsQty = items_qty ?? 0;
        if (item && Array.isArray(restItems)) {
          totalItemsQty -= item.qty;
          item.qty = newQty;
          totalItemsQty += newQty;
        }
        return { item, totalItemsQty, restItems };
      };

      const updatedCartTotal = updateItemQty(cartTotal);
      const updatedCart = updateItemQty(cart);

      setCartWithTotal({
        cart: {
          ...cart,
          items_qty: updatedCart.totalItemsQty,
          items: [...updatedCart.restItems, updatedCart.item],
        },
        cartTotal: {
          ...cartTotal,
          items_qty: updatedCartTotal.totalItemsQty,
          items: [...updatedCartTotal.restItems, updatedCartTotal.item],
        },
      });
    },
    [cart, cartTotal]
  );

  const onUpdateQuantity = React.useCallback(async () => {
    setIsUpdateCartLoading(true);
    const { items, id } = cart ?? {};
    if (itemsToUpdateQuantities.current) {
      const itemsUpdateQueue = Object.keys(itemsToUpdateQuantities.current).map(
        (itemId) => {
          const itemQuantity = itemsToUpdateQuantities.current?.[itemId];
          const itemToUpdate = items?.find?.(
            (item) => item?.item_id?.toString() === itemId
          );
          if (id && itemToUpdate && itemQuantity) {
            return addItemToCart({
              sku: itemToUpdate.sku,
              quantity: itemQuantity,
              cart,
            });
          }
          return null;
        }
      );
      try {
        if (itemsUpdateQueue.length > 0) {
          await Promise.allSettled(itemsUpdateQueue);
        }
      } finally {
        await getCart().catch();
        itemsToUpdateQuantities.current = null;
        setIsUpdateCartLoading(false);
        setUpdatingItemId(null);
      }
    }
  }, [cart, getCart]);

  const onItemQuantityChanged = React.useCallback(
    (itemId: number, newQty: number) => {
      if (isUpdateCartLoading) {
        return;
      }
      if (newQty === 0) {
        showRemoveItemModal(itemId);
        return;
      }
      setUpdatingItemId(itemId);
      onItemQuantityLocallyChanged(itemId, newQty);
      if (itemsToUpdateQuantities.current === null) {
        itemsToUpdateQuantities.current = { [itemId]: newQty };
      } else {
        itemsToUpdateQuantities.current[itemId] = newQty;
      }
      if (updateItemQuantityDebounce.current) {
        clearTimeout(updateItemQuantityDebounce.current);
      }
      updateItemQuantityDebounce.current = setTimeout(() => {
        onUpdateQuantity();
      }, 512);
    },
    [onItemQuantityLocallyChanged, onUpdateQuantity, isUpdateCartLoading]
  );

  const onRefresh = React.useCallback(async () => {
    setIsUpdateCartLoading(true);
    setCartWithTotal(null);
    await getCart().catch();
    setIsUpdateCartLoading(false);
  }, []);

  const onAddOrIncrementItemQuantityPress = useCallback(
    async (sku: string) => {
      try {
        setIsUpdateCartLoading(true);
        await addOrIncrementItemQuantity(sku);
        await getCart().catch();
      } finally {
        setIsUpdateCartLoading(false);
      }
    },
    [getCart]
  );

  const onViewMoreYouMayAlsoLike = useCallback(() => {
    if (!youMayAlsoLikeConfiguration?.categoryId) {
      return;
    }
    navigateToProductListing(
      navigation,
      MarketplaceListingTemplate.YOU_MAY_ALSO_LIKE,
      {
        categoryId: youMayAlsoLikeConfiguration?.categoryId,
        skuNotIn: youMayAlsoLikeConfiguration?.skuNotIn,
        productType: isGiftMode ? MarketplaceProductType.Virtual : undefined,
      }
    );
  }, [isGiftMode, youMayAlsoLikeConfiguration]);

  const onViewMoreBestSellers = useCallback(() => {
    navigateToProductListing(
      navigation,
      MarketplaceListingTemplate.TOP_SELLING,
      {
        productType: isGiftMode ? MarketplaceProductType.Virtual : undefined,
      }
    );
  }, [isGiftMode, navigation]);

  return {
    primaryButton: showEmptyView ? undefined : primaryButton,
    addMoreItemsButton:
      showEmptyView || isGiftMode ? undefined : addMoreItemsButton,
    productList,
    cart,
    cartTotal,
    unavailableItems,
    removeItemModalRef,
    isUpdateCartLoading,
    updatingItemId,
    showEmptyView,
    bestSellerConfiguration,
    youMayAlsoLikeConfiguration,
    t,
    onItemQuantityLocallyChanged,
    removeCartItem,
    goToLanding,
    onItemQuantityChanged,
    onRefresh,
    onAddOrIncrementItemQuantityPress,
    onViewMoreYouMayAlsoLike,
    onViewMoreBestSellers,
    isVirtual,
    isGiftMode,
  };
};

export default useController;
