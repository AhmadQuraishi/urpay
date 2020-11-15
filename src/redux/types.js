// @flow

import {LOGIN_STATUS} from "./redux.actions/setLoginStatus";
import type {WalletTypes} from "../util/types";

export type LoginProcessDataType = {
    mobile?: string,
    poiNumber?: string,
    otp?: string,
    otpRef?: string,
    passcode?: string,
    absherOTPEcho?: string,
    absherOTPRef?: string,
    deviceId: string,
}


export type LoginStatusType =
    null
    | LOGIN_STATUS.USER_LOGGED_IN
    | LOGIN_STATUS.DEVICE_NOT_REGISTERED
    | LOGIN_STATUS.DEVICE_LOGGED_IN

export type UserDetailsType = {
    consumerId: string,
    userId: string,
    consumerName?: string,
    consumerStatus?: string,
    mobile: string,
    wallets: Array<{ id: string, type: WalletTypes, tier: string }>,
    kycStatus?: string,
    kycDate?: string,
    IdValidationStatus?: string,
    IdExpiryStatus?: string,
}
