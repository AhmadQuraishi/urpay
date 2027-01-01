// @flow
import type {LoginProcessDataType} from 'urpay/redux/types';
import {
  UPDATE_LOGIN_PROCESS_DATA,
  CLEAR_LOGIN_PROCESS_DATA,
} from 'urpay/redux/redux.actions';

/**
 * used to set and update login process data.
 * ex: mobile, id, otp, otpRef, passcode
 * @param data
 * @returns {{payload: *, type: string}}
 * @function
 */
export const SetLoginProcessDataAction = (data: LoginProcessDataType) => {
  return {type: UPDATE_LOGIN_PROCESS_DATA, payload: data};
};

export const ClearLoginProcessDataAction = () => {
  return {type: CLEAR_LOGIN_PROCESS_DATA, payload: null};
};
