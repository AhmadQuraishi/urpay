import {GENERAL_ISSUE_CUSTOM, INTERNET_CONNECTION_FAILED, USER_NOT_FOUND, WRONG_OTP, WALLET_NOT_FOUND} from "./_APIErrorCodes";

const ErrorMessage:{en:string,ar:string} = (errorCode) => {
    console.log(errorCode);
    switch (errorCode) {
        case USER_NOT_FOUND:
            return 'User not found. Please register'
        case INTERNET_CONNECTION_FAILED:
            return 'Please check your internet connection'
        case GENERAL_ISSUE_CUSTOM:
            return 'Something wrong. Please try again later.'
        case WRONG_OTP:
            return 'Wrong OTP. Please make sure to enter the correct OTP'
        case WALLET_NOT_FOUND:
            return('Mobile number is not registered');
        default:
            return 'Something Wrong. Please contact customer support'
    }
};

export default ErrorMessage
