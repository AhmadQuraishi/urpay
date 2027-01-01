import {RootReducer} from 'src/../App';
import api from 'urpay/api';
import {SetCartTotalItems, SetToast} from 'urpay/redux/redux.actions';
import {
  DMPCartResponse,
  ERROR_CODE_CART_EMPTY,
  ERROR_CODE_CART_TOTAL_ZERO,
} from 'src/v2/features/marketplace/api/marketplace.types';
import i18n from 'src/i18next/i18n';
import {CartType} from './types';
import AppContext, {IS_GIFT_MODE} from 'urpay/utils/AppContext';
export const getCartWithCartTotal = async (cartType: CartType) => {
  const [cartResult, cartTotalResult] = await Promise.allSettled([
    getCart(cartType),
    getCartTotal(cartType),
  ]);
  const cartData =
    cartResult.status === 'fulfilled' ? cartResult.value : null;
  if (!cartData) {
    return null;
  }
  if (cartData.items_count && cartData.items_count > 0) {
    const cartTotalData =
      cartTotalResult.status === 'fulfilled' ? cartTotalResult.value : null;
    return {
      cart: cartData,
      cartTotal: cartTotalData,
      data: cartData,
      pagination: 0,
    };
  }
  return {cart: cartData, cartTotal: null};
};

export const getCart = async (cartType: CartType = CartType.Normal) => {
  const dispatch = RootReducer.dispatch;
  const isGiftMode = AppContext.get(IS_GIFT_MODE, true) ?? false;
  const cartData = await api.API_Calls.Store.getDMPSplitCartDetails({
    cartType,
    isGiftCart: isGiftMode,
  }).catch((e) => {
    return e;
  });
  if (!cartData) {
    return null;
  }
  if (cartData.withError === true) {
    if (cartData.errorCode === ERROR_CODE_CART_EMPTY) {
      dispatch(SetCartTotalItems(0));
    } else {
      dispatch(SetToast(i18n.t('cart.errors.2'), 'danger'));
    }
    return null;
  }
  if (
    (cartData.body?.items_qty || cartData.body?.items_qty === 0) &&
    cartType !== CartType.BuyNow
  ) {
    dispatch(SetCartTotalItems(cartData.body?.items_qty));
  }
  return cartData.body;
};

export const getCartTotal = async (cartType: CartType = CartType.Normal) => {
  const dispatch = RootReducer.dispatch;

  const cartTotalData = await api.API_Calls.Store.getDMPSplitCartTotal({
    buy_now: cartType,
  });

  if (cartTotalData.withError === true) {
    if (cartTotalData.errorCode !== ERROR_CODE_CART_TOTAL_ZERO) {
      dispatch(
        SetToast(api.getErrorMessage(cartTotalData.errorCode), 'danger')
      );
    }
    return null;
  }

  return cartTotalData.body;
};

export const addItemToCart = async ({
  sku,
  quantity,
  cart,
  showErrorToast = true,
  cartType = CartType.Normal,
}: {
  sku: string;
  quantity: number;
  cart?: DMPCartResponse;
  showErrorToast?: boolean;
  cartType?: CartType;
}) => {
  const dispatch = RootReducer.dispatch;
  // BuyNow payload never uses cartData, so skip fetching it.
  const cartData =
    cart ??
    (cartType === CartType.BuyNow
      ? undefined
      : await getCart(cartType).catch());

  let itemId;
  if (
    cartData?.id &&
    cartType !== CartType.BuyNow &&
    cartType !== CartType.Gift
  ) {
    const existingItem = cartData.items?.find((item) => item.sku === sku);
    itemId = existingItem?.item_id;
  }

  const payload =
    cartType === CartType.BuyNow
      ? {sku, qty: quantity, item_id: itemId, quote_id: undefined}
      : {
          quote_id: cartData?.id,
          sku,
          qty: quantity,
          item_id: itemId,
          isGiftCart: cartType === CartType.Gift ? true : undefined,
        };

  return (
    cartType === CartType.BuyNow
      ? api.API_Calls.Store.addDMPSplitBuyNowCart(payload)
      : api.API_Calls.Store.addDMPSplitCart(payload)
  )
    .then((response) => {
      if (response?.body?.qty && response?.body?.qty !== payload?.qty) {
        dispatch(
          SetToast(
            i18n.t(
              'UrpayStore.Limit.Hint',
              'Sock quantity is limited to {{Quantity}}. Please reduce the quantity to proceed.',
              {
                Quantity: response?.body?.qty,
              }
            ),
            'danger'
          )
        );
      }
      return response;
    })
    .catch((e) => {
      if (showErrorToast) {
        dispatch(SetToast(api.getErrorMessage(e?.errorCode), 'danger'));
      }
      throw e;
    });
};

export const addOrIncrementItemQuantity = async (
  sku: string,
  quantityToAdd: number = 1,
  showErrorToast: boolean = true,
  isChangeQuantity: boolean = false
) => {
  const cartData = await getCart().catch();
  const quantity =
    quantityToAdd +
    (cartData?.items?.find?.((item) => item.sku === sku)?.qty ?? 0);

  await addItemToCart({
    sku,
    cart: cartData ?? undefined,
    quantity,
    showErrorToast,
  }).catch((e) => {
    throw e;
  });
  await getCart().catch();
};

export const addItem = async (
  sku: string,
  quantityToAdd: number = 1,
  showErrorToast: boolean = true,
  isChangeQuantity: boolean = false
) => {
  const cartData = await getCart().catch();
  const quantity = isChangeQuantity
    ? quantityToAdd
    : quantityToAdd +
      (cartData?.items?.find?.((item) => item.sku === sku)?.qty ?? 0);
  await addItemToCart({
    sku,
    cart: cartData ?? undefined,
    quantity,
    showErrorToast,
  }).catch((e) => {
    throw e;
  });
  await getCart().catch();
};
