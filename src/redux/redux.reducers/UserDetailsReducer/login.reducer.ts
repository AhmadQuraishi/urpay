import {SET_LOGIN_DATA} from 'urpay/redux/redux.actions';
import {LoginResponseType} from 'urpay/redux/types';

const initialState: LoginResponseType = {};

const LoginData = (state = initialState, {type, payload}) => {
  switch (type) {
    case SET_LOGIN_DATA:
      return payload;
    default:
      return state;
  }
};

export default LoginData;
