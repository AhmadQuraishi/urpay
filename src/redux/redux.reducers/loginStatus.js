import {SET_LOGIN_STATUS_ACTION} from 'urpay/redux/redux.actions';

function LoginStatus(state = null, action) {
  if (action.type === SET_LOGIN_STATUS_ACTION) {
    return action.payload;
  }
  return state;
}

export default LoginStatus;
