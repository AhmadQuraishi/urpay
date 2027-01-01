import {SET_USER_WALLET_DATA} from 'urpay/redux/redux.actions';
import {UserWalletTypes} from 'urpay/redux/types';

const initialState: UserWalletTypes = [];

const UserWallets = (state = initialState, {type, payload}) => {
  switch (type) {
    case SET_USER_WALLET_DATA:
      return payload;
    default:
      return state;
  }
};

export default UserWallets;
