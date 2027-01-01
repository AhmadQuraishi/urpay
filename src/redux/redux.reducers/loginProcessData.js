import {
  CLEAR_LOGIN_PROCESS_DATA,
  UPDATE_LOGIN_PROCESS_DATA,
  SET_LOGIN_STATUS_ACTION,
  LOGIN_STATUS,
} from 'urpay/redux/redux.actions';

/**
 * this state will hold the data while the user is trying to login.
 * ex: mobile, id, passcode, otpRef, otp
 * we have this state to handle the login data that comes from multiple pages
 * @param state
 * @param action
 * @returns {{}}
 * @constructor
 */
const LoginProcessData = (state = {}, action) => {
  switch (action.type) {
    case UPDATE_LOGIN_PROCESS_DATA:
      return {...state, ...action.payload};
    case CLEAR_LOGIN_PROCESS_DATA:
      return {};
    case SET_LOGIN_STATUS_ACTION:
      if (action.payload === LOGIN_STATUS.USER_LOGGED_IN) {
        return {...state, showPasscode: false};
      }
      return state;
    default:
      return state;
  }
};

export default LoginProcessData;
