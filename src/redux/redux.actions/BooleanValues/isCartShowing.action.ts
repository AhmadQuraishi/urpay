import {SET_IS_CART_SHOWING} from 'urpay/redux/redux.actions';

export const SetIsCartShowing = (status: boolean) => {
  return {type: SET_IS_CART_SHOWING, payload: status};
};
