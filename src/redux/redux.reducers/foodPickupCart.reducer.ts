import {
  SET_FOOD_PICKUP_CART,
  SET_FOOD_PICKUP_PROMO_TXT,
  SET_FOOD_PICKUP_APPLIED_PROMO,
  SET_IS_LOADING_FOOD_PICKUP_CART,
  CLEAR_FOOD_PICKUP_CART,
} from 'urpay/redux/redux.actions';
import type {FoodPickupCartType as Cart} from 'urpay/redux/types';

const initialState: Cart = {};

function FoodPickupCart(state = initialState, {type, payload}) {
  switch (type) {
    case SET_FOOD_PICKUP_CART:
      return {...state, ...payload};
    case SET_FOOD_PICKUP_PROMO_TXT:
      return {...state, promoTxt: payload};
    case SET_FOOD_PICKUP_APPLIED_PROMO:
      return {...state, appliedPromo: payload};
    case SET_IS_LOADING_FOOD_PICKUP_CART:
      return {...state, isCartLoading: payload};
    case CLEAR_FOOD_PICKUP_CART:
      return {};
    default:
      return state;
  }
}
export default FoodPickupCart;
