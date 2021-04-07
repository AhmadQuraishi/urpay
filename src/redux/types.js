// @flow

import {LOGIN_STATUS} from './redux.actions/setLoginStatus';
import type {WalletTypes} from '../util/types';
import {bool} from 'yup';

export type LoginProcessDataType = {
    mobile?: string,
    poiNumber?: string,
    otp?: string,
    otpRef?: string,
    otpToken?: string,
    passcode?: string,
    absherOTPEcho?: string,
    absherOTPRef?: string,
    arbOTPEcho?: string,
    arbOTPRef?: string,
    deviceId: string,
    securityToken?: string,
    refreshSecurityToken?: string,
    isChangeMobile: boolean,
    isChangeMobileRequireVerification: boolean,
    requiredFields?:Array<string>,
    otpPurpose?:string,
    isRegistered:boolean
}

export type ShowComingSoonType = boolean


export type LoginStatusType =
    null
    | LOGIN_STATUS.USER_LOGGED_IN
    | LOGIN_STATUS.DEVICE_NOT_REGISTERED
    | LOGIN_STATUS.DEVICE_LOGGED_IN

export type UserDetailsType = {
    consumerId?: string,
    userId?: string,
    isNotificationsAllowed?: boolean,
    isNotificationAlertShowing: boolean,
    consumerName?: { en: string, ar: string },
    consumerFirstName?: { en: string, ar: string },
    showingNameBasedOnLang?: string,
    showingFirstNameBasedOnLang?: string,
    availableBalance?: number,
    consumerStatus?: string,
    poiNumber: string,
    mobile?: string,
    wallets?: { id: string, type: WalletTypes, tier: string, walletNum: string }[],
    kycStatus?: string,
    kycDate?: string,
    IdValidationStatus?: string,
    IdExpiryStatus?: string,
    allowPromotions?: boolean,
    allowQRCodePaymentBeforeLogin?: boolean,
    showProfilePic?: boolean,
    email?: string,
    incomeRange?: string,
    isIdExpired?: boolean,
    isIdValidated?: boolean,
    jobCategory?: string,
    showName?: boolean,
    status?: string,
    profilePic?: string,
    virtualIBAN?: string,
    tierDetails: {
        id: string,
        code: string,
        description: { en: string, ar: string },
        incomingMonthlyLimit: number,
        outgoingMonthlyLimit: number,
        allowedTransactionGroups: {
            incomingMonthlyLimit: number,
            outgoingMonthlyLimit: number,
            transactionGroupCode: number
        }[],
        allowedTransactionRequestTypes: {
            maxTransactionAmountLimit: number,
            minTransactionAmountLimit: number,
            transactionRequestTypeCode: string,
            transactionRequestTypeId: number
        }[]
    }

}


export type IsTabsShowingType = boolean;


export type ContactsListType =
    null
    | Array<{ fullName: string, firstName: string, middleName?: string, lastName?: string, letterThum: string, mobile: string, mobileLabel: string, email: Array<string>, img: string, isURPay?: boolean }>

export type NotificationCounterType = number;

export type ToastType = {
    message: string,
    status: "success" | "danger" | "warning"
}
export type CardsFlowType = {
    vPan?: string,
    oldPinCode?: string,
    newPinCode?: string,

}
