import {SET_IS_CART_SHOWING} from 'urpay/redux/redux.actions';

function IsCartShowing(state = true, {type, payload}) {
  switch (type) {
    case SET_IS_CART_SHOWING:
      return payload;
    default:
      return state;
  }
}

export default IsCartShowing;
