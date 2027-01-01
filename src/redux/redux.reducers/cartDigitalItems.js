// @flow
import {SET_INTERNET_CONNECTION_ACTION} from 'urpay/redux/redux.actions';

function CartDigitalItems(state: any = [], action: any): any {
  if (action.type === SET_INTERNET_CONNECTION_ACTION) {
    return [...state, action.type];
  }
  return state;
}

export default CartDigitalItems;
