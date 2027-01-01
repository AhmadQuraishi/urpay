import {SET_USER_WALLET_DATA} from 'urpay/redux/redux.actions';
import {UserWalletTypes} from 'urpay/redux/types';

export const setUserWallet = (payload: UserWalletTypes) => ({
  type: SET_USER_WALLET_DATA,
  payload,
});
