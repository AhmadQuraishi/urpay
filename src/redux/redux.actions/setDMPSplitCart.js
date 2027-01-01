// @flow
import {SET_CART_ID, SET_CART_TOTAL_ITEMS} from 'urpay/redux/redux.actions';

type DMPSplitCart = {
  cartId: number,
};

export const SetDMPSplitCartId = (
  cartId: DMPSplitCart
): Record<string, any> => ({
  type: SET_CART_ID,
  payload: cartId,
});

export const SetCartTotalItems = (
  cartTotalItems: number
): Record<string, any> => ({
  type: SET_CART_TOTAL_ITEMS,
  payload: cartTotalItems,
});
