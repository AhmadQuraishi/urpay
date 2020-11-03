export const LOGIN_STATUS = {
    DEVICE_LOGGED_IN: "device-logged-in",//indicate that device is already registered but the user is not logged in(show the camera)
    USER_LOGGED_IN: "user-logged-in", //indicate that user is fully logged in
    DEVICE_NOT_REGISTERED: "device-not-registered", //indicate the user nor the device is logged in (show registration or tour)
}

export const SET_LOGIN_STATUS_ACTION = 'set-login-status-action';

/**
 * null - app still loading - we don't know the status yet
 * DEVICE_LOGGED_IN - user is logged in before but user should authentication
 * USER_LOGGED_IN = user is already logged in and authenticate - session is active
 */
type statusType = null | LOGIN_STATUS.DEVICE_LOGGED_IN | LOGIN_STATUS.USER_LOGGED_IN | LOGIN_STATUS.DEVICE_NOT_REGISTERED

export function SetLoginStatus(status: statusType) {
    return ({type: SET_LOGIN_STATUS_ACTION, payload: status});
}

