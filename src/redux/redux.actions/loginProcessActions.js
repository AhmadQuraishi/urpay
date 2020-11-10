// @flow
import type {LoginProcessDataType} from "../types";

export const UPDATE_LOGIN_PROCESS_DATA = 'update-login-process-data';
export const CLEAR_LOGIN_PROCESS_DATA = 'clear-login-process-data';

/**
 * used to set and update login process data.
 * ex: mobile, id, otp, otpRef, passcode
 * @param data
 * @returns {{payload: *, type: string}}
 * @constructor
 */
export const SetLoginProcessDataAction = (data: LoginProcessDataType) => {
    return ({type: UPDATE_LOGIN_PROCESS_DATA, payload: data});
}

export const ClearLoginProcessDataAction = () => {
    return ({type: CLEAR_LOGIN_PROCESS_DATA, payload: null});
}
