import {SET_SHOW_BALANCE} from 'urpay/redux/redux.actions';

export const setShowBalance = (payload: boolean) => ({
  type: SET_SHOW_BALANCE,
  payload,
});
