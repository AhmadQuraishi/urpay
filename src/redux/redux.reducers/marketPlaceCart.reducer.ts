import {
  SET_MARKET_PLACE_CART,
  CLEAR_MARKET_PLACE_CART,
  SET_IS_LOADING_MARKET_PLACE_CART,
} from 'urpay/redux/redux.actions';
import type {MarketPlaceCartType as Cart} from 'urpay/redux/types';

function MarketPlaceCart(state: Cart = {}, {type, payload}) {
  switch (type) {
    case SET_MARKET_PLACE_CART:
      return {...state, ...payload};
    case SET_IS_LOADING_MARKET_PLACE_CART:
      return {...state, isCartLoading: payload};
    case CLEAR_MARKET_PLACE_CART:
      return {};
    default:
      return state;
  }
}
export default MarketPlaceCart;
