import {CLEAR_LOGIN_PROCESS_DATA, UPDATE_LOGIN_PROCESS_DATA} from "../redux.actions/loginProcessActions";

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
            return {}
        default:
            return state;
    }
}

export default LoginProcessData
