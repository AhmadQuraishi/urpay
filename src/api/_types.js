// @flow

import type {WalletTypes} from "../util/types";

export type APIHeaderType = {
    deviceToken: string,
    lang: "EN" | "AR",
    devPlatform: "Android" | "IOS",
    appVersion: number,
    lat: number,
    long: number,
    jwt: string,
    otpToken?: string,
}

export type APIResponseType = {
    withError: boolean,
    errorCode?: string,
    body: {}
}

export type APIResponseStructureType = {
    body: Object,
    header: Object
}


export type LoginReqType = {
    poiNum: string,
    mobileNumber: string,
    otpToken: string,
    passCode: string
}

export type LoginResType = {
    userId: string,
    consumerId: string,
    consumerName: string,
    consumerStatus: string,
    mobileNumber: string,
    wallets: Array<{ id: string, type: WalletTypes, tier: string }>,
    kycStatus: string,
    kycDate: date,
    idValidationStatus: string,
    idExpiryStatus: string,
}

export type GenerateOTPReqType = {
    mobileNumber: string,
    params: Array<string>,
    purpose: string,
}

export type GenerateOTPResType = {
    OTPReference: string
}

export type ResendOTPReqType = {
    mobileNumber: string,
    otpRef: string,
    params: Array<string>,
    purpose: string,
}

export type ResendOTPResType = {
    OTPReference: string
}


export type ValidateOTPReqType = {
    mobileNumber: string,
    otp: number,
    otpRef: number,
    params: Array<string>,
    purpose: string,
}

export type ValidateOTPResType = {}

export type ConsumerPreLoginReqType = {
    mobile: string,
    poiNum: string
}

export type ConsumerPreLoginResType = {
    isRegistered: boolean
}


export type ConsumerOnBoardingReqType = {
    poiNum: string,
    mobileNumber: string,
    passCode: string,
    OTPRefrence: string
}

export type ConsumerOnBoardingResType = {
    consumerId: string,
    walletNum: string,
    walletTier: string
}

export type InitiateAbsherConsumerVerificationReqType = {
    consumerId: string,
}

export type InitiateAbsherConsumerVerificationResType = {
    otpReference: string,
    otpEcho: string
}

export type ConfirmAbsherConsumerVerificationReqType = {
    consumerId: string,
    otpReference: string,
    otpEcho: string,
    otpValue: string
}

export type InitiateARBConsumerVerificationReqType = {
    consumerId: string,
}
export type InitiateARBConsumerVerificationResType = {
    otpReference: string,
    otpEcho: string
}

export type ConfirmARBConsumerVerificationReqType = {
    consumerId: string,
    otpReference: string,
    otpEcho: string,
    otpValue: string
}

export type ExecuteYakeenConsumerVerificationReqType = {
    consumerId: string,
    dateOfBirth: string
}


export type ExecuteYakeenConsumerVerificationResType = {
    status: string,
}

export type UpdateKYCReqType = {
    consumerId: string,
    email: string,
    incomeMinAmt: number,
    incomeMaxAmt: number,
    currency: string,
    jobDescription: string
}
