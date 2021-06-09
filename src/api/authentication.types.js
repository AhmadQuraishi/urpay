// @flow


import type {APIResponseType, WalletTypes} from '../util/types';


//======================== Class Interface ==============================

export interface AuthenticationInterface {
    login(req: LoginReqType): Promise<{ body: LoginResType } & APIResponseType>,

    consumerOnBoarding(req: ConsumerOnBoardingReqType): Promise<{ body: ConsumerOnBoardingResType } & APIResponseType>,

    preLogin(req: ConsumerPreLoginReqType): Promise<{ body: ConsumerPreLoginResType } & APIResponseType>,

    initiateAbsherConsumerVerification(req: InitiateAbsherConsumerVerificationReqType): Promise<{ body: InitiateAbsherConsumerVerificationResType } & APIResponseType>,

    confirmAbsherConsumerVerification(req: ConfirmAbsherConsumerVerificationReqType): Promise<{ body: ConfirmAbsherConsumerVerificationResType } & APIResponseType>,

    initiateARBConsumerVerification(req: InitiateARBConsumerVerificationReqType): Promise<{ body: InitiateARBConsumerVerificationResType } & APIResponseType>,

    confirmARBConsumerVerification(req: ConfirmARBConsumerVerificationReqType): Promise<{ body: ConfirmARBConsumerVerificationResType } & APIResponseType>,

    executeYakeenConsumerVerification(req: ExecuteYakeenConsumerVerificationReqType): Promise<{ body: ExecuteYakeenConsumerVerificationResType } & APIResponseType>,

    updateKYC(req: UpdateKYCReqType): Promise<{ body: UpdateKYCResType } & APIResponseType>,

    generateOTP(req: GenerateOTPReqType): Promise<{ body: GenerateOTPResType } & APIResponseType>,

    resendOTP(req: ResendOTPReqType): Promise<{ body: ResendOTPResType } & APIResponseType>,

    validateOTP(req: ValidateOTPReqType): Promise<{ body: ValidateOTPResType } & APIResponseType>,

    consumerRegisterDevice(req: ConsumerRegisterDeviceReqType): Promise<{ body: ConsumerRegisterDeviceResType } & APIResponseType>,

    consumerRegisterDevice(req: ConsumerRegisterDeviceReqType): Promise<{ body: ConsumerRegisterDeviceResType } & APIResponseType>,

    passwordResetAuthorization(req: PasswordResetAuthorizationReqType): Promise<{ body: PasswordResetAuthorizationResType } & APIResponseType>,

    passwordResetRulesInquiry(req: PasswordResetRulesInquiryReqType): Promise<{ body: PasswordResetRulesInquiryResType } & APIResponseType>,

    changeConsumerPasscode(req: ChangeConsumerPasscodeReqType): Promise<{ body: ChangeConsumerPasscodeResType } & APIResponseType>,

    getDevicesList(req: GetDevicesListReqType): Promise<{ body: GetDevicesListResType } & APIResponseType>,

    removeDevice(req: RemoveDeviceReqType): Promise<{ body: RemoveDeviceResType } & APIResponseType>,

    initiateAbsherChangeMobile(req: InitiateAbsherChangeMobileVerificationReqType): Promise<{ body: InitiateAbsherChangeMobileVerificationResType } & APIResponseType>,

    confirmAbsherChangeMobile(req: ConfirmAbsherChangeMobileVerificationReqType): Promise<{ body: ConfirmAbsherChangeMobileVerificationResType } & APIResponseType>,

    executeARBChangeMobile(req: ExecuteARBChangeMobileVerificationReqType): Promise<{ body: ExecuteARBChangeMobileVerificationResType } & APIResponseType>,

    validateMobileChange(req: ValidateMobileChangeReqType): Promise<{ body: ValidateMobileChangeResType } & APIResponseType>,

    changeMobile(req: ChangeMobileNumberReqType): Promise<{ body: ChangeMobileNumberResType } & APIResponseType>,

    consumerPrivilege(req: ConsumerPrivilegeReqType): Promise<{ body: ConsumerPrivilegeResType } & APIResponseType>,


};


//========================================================================
export type LoginReqType = {
    poiNum?: string,
    mobileNumber?: string,
    otpToken?: string,
    passCode: string
};

export type LoginResType = {
    userId: string,
    consumerId: string,
    consumerName: string,
    consumerStatus: string,
    mobileNumber: string,
    wallets: { id: string, type: WalletTypes, tier: string }[],
    kycStatus: string,
    kycDate: string,
    idValidationStatus: string,
    idExpiryStatus: string,
    securityToken: string,
    refreshSecurityToken: string,
    principleId: string,
    principleType: string,
    sessionId: string,
}

export type GenerateOTPReqType = {
    mobileNumber: string,
    params?: string[],
    purpose?: string,
}

export type GenerateOTPResType = {
    OTPReference: string,
    OTPToken: string,
}

export type ResendOTPReqType = {
    mobileNumber: string,
    otpRef: string,
    params: string[],
    purpose: string,
}

export type ResendOTPResType = {
    OTPReference: string,
    OTPToken: string,
}


export type ValidateOTPReqType = {
    mobileNumber: string,
    otp: number,
    otpRef: number,
    params?: string[],
    purpose: string,
}

export type ValidateOTPResType = {
    otpToken?: string,
}

export type ConsumerPreLoginReqType = {
    mobile: string,
    poiNum: string
}

export type ConsumerPreLoginResType = {
    isRegistered: boolean,
    isMobileChanged: boolean,
    isResetPasswordRequired: boolean,
    isBlocked: boolean,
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
    walletTier: string,
    deviceToken: string,
    securityToken: string
}

export type InitiateAbsherConsumerVerificationReqType = {
    consumerId: string,
}

export type InitiateAbsherConsumerVerificationResType = {
    otpReference: string,
    otpEcho: string
    otpToken: string,
}

export type ConfirmAbsherConsumerVerificationReqType = {
    consumerId: string,
    otpReference: string,
    otpEcho: string,
    otpValue: string
}
//todo check the expected status with BE
export type ConfirmAbsherConsumerVerificationResType = {
    status?: string
}

export type InitiateARBConsumerVerificationReqType = {
    consumerId: string,
}
export type InitiateARBConsumerVerificationResType = {
    isVerified: boolean
}

export type ConfirmARBConsumerVerificationReqType = {
    consumerId: string,
    otpReference: string,
    otpEcho: string,
    otpValue: string
}

export type ConfirmARBConsumerVerificationResType = {
    status: string,
}

export type ExecuteYakeenConsumerVerificationReqType = {
    consumerId: string,
    dateOfBirth?: string,
    idExpiryDate?: string,
}


export type ExecuteYakeenConsumerVerificationResType = {
    status: string,
}

export type UpdateKYCReqType = {
    consumerId: string,
    additionalIncomeSource: string,
    basicIncomeSource: string,
    employer: string,
    incomeRange: string,
    jobCategory: string,
    email: string,
    jobTitle: string,
}

export type UpdateKYCResType = {
    consumerStatus: string
}

export type ConsumerRegisterDeviceReqType = {
    mobile: string,
    poiNum: string,
    passcode: string
}

export type ConsumerRegisterDeviceResType = {
    deviceToken: string,
    refreshDeviceToken: string,
}

export type RefreshSessionReqType = {}

export type RefreshSessionResType = {}
export type PasswordResetAuthorizationReqType = {

    mobileNumber: string,
    poiNumber: number,
    validationFields: any

}

export type PasswordResetAuthorizationResType = {
    OTPToken: string,
}


export type PasswordResetRulesInquiryReqType = {
    mobileNumber?: string,
    isLogedIn: boolean
}

export type PasswordResetRulesInquiryResType = {
    isAllowed?: boolean,
    isOTPRequired?: boolean,
    validationFields?: Array<string>
}

export type ChangeConsumerPasscodeReqType = {

    action: string,
    currentPasscode?: number,
    newPasscode?: number,
    userName: string

}

export type ChangeConsumerPasscodeResType = {}


export type GetDevicesListReqType = {
    poiNumber: string,
}

export type GetDevicesListResType = {
    id: string,
    deviceToken: string,
    lastSeenDateTime: string,
    name: string,
    os: 'Android' | 'IOS',
}[]

export type RemoveDeviceReqType = {
    deviceId: string,
    removalType: 'TRUSTED' | 'LOGGED' | 'REGISTER',
    poiNumber: string,
}
export type RemoveDeviceResType = {
    isSuccess: boolean
}

export type ConsumerPrivilegeReqType = {

    userName: string,
    password: string,

}
export type ConsumerPrivilegeResType = {
    xPrivilegeToken:string,
    userId: string,
    phoneNumber: string,
    firstName: string,
    familyName: string,
    email: string,
    partyId: string

}

export type InitiateAbsherChangeMobileVerificationReqType = {
    consumerId: string,
    newMobile: string,
}

export type InitiateAbsherChangeMobileVerificationResType = {
    otpReference: string,
    status: string,
}

export type ConfirmAbsherChangeMobileVerificationReqType = {
    newMobileNumber: string,
    otpReference: string,
    otpValue: string
}

export type ConfirmAbsherChangeMobileVerificationResType = {
    status: string,
    otpToken: string,
}

export type ExecuteARBChangeMobileVerificationReqType = {
    newMobileNumber: string,
    consumerId: string
}
export type ExecuteARBChangeMobileVerificationResType = {
    status: string
}

export type ValidateMobileChangeReqType = {
    newMobileNumber: string,
    consumerId: string
}

export type ValidateMobileChangeResType = {
    changeRule: string,
}

export type ChangeMobileNumberReqType = {
    newMobileNumber: string,
    consumerId: string
}

export type ChangeMobileNumberResType = {}


