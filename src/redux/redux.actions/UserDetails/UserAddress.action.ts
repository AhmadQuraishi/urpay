import {SET_USER_ADDRESS} from 'urpay/redux/redux.actions';
import {UserAddressType} from 'urpay/redux/types';

export const setUserAddress = (payload: UserAddressType) => ({
  type: SET_USER_ADDRESS,
  payload,
});
