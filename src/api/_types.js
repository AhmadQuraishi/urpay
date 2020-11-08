// @flow

import {Util} from "../util";
import {bool} from "yup";

export type LoginReqType = {
    poiNum: string,
    mobileNumber: string,
    passCode: string
}

export type LoginResType = {
    consumerId: string,
    consumerName: string,
    consumerStatus: string,
    mobileNumber: string,
    walletNumber: string,
    walletType: "C" | "M",
    walletTier: string,
    kycStatus: string,
    kycDate: date,
    validIdStatus: boolean,
    validIdExpiry: boolean,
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
