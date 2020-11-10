import type {LoginStatusType} from "../types";

export const LOGIN_STATUS = {
    DEVICE_LOGGED_IN: "device-logged-in",//indicate that device is already registered but the user is not logged in(show the camera)
    USER_LOGGED_IN: "user-logged-in", //indicate that user is fully logged in
    DEVICE_NOT_REGISTERED: "device-not-registered", //indicate the user nor the device is logged in (show registration or tour)
}

export const SET_LOGIN_STATUS_ACTION = 'set-login-status-action';

/**
 * Based on login status we will take decision what we have to show for the customer.
 * null - app still loading - we don't know the status yet
 * DEVICE_LOGGED_IN - user is logged in before but user should authentication - show the camera and let user login using biometric
 * USER_LOGGED_IN = user is already logged in and authenticate - session is active
 */
export function SetLoginStatus(status: LoginStatusType) {
    return ({type: SET_LOGIN_STATUS_ACTION, payload: status});
}

