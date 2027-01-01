import {LoginResponseType} from 'src/redux/types';
import {SET_LOGIN_DATA} from 'src/redux/redux.actions';

export const setLoginData = (payload: LoginResponseType) => ({
  type: SET_LOGIN_DATA,
  payload,
});
