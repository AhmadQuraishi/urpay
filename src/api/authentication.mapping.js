// @flow

import {Util} from '../util';
import type {
    ConfirmAbsherConsumerVerificationReqType,
    ConsumerOnBoardingReqType,
    ConsumerOnBoardingResType,
    ConsumerPreLoginReqType,
    ConsumerPreLoginResType,
    ConsumerRegisterDeviceReqType,
    ConsumerRegisterDeviceResType,
    ExecuteYakeenConsumerVerificationReqType,
    ExecuteYakeenConsumerVerificationResType,
    GenerateOTPReqType,
    GenerateOTPResType,
    InitiateAbsherConsumerVerificationReqType,
    InitiateAbsherConsumerVerificationResType,
    InitiateARBConsumerVerificationReqType,
    InitiateARBConsumerVerificationResType,
    LoginReqType,
    LoginResType,
    RefreshSessionResType,
    ResendOTPReqType,
    ResendOTPResType,
    UpdateKYCReqType,
    ValidateOTPReqType,
    ValidateOTPResType,
    PasswordResetAuthorizationReqType,
    PasswordResetAuthorizationResType,
    PasswordResetRulesInquiryReqType,
    PasswordResetRulesInquiryResType,
    ChangeConsumerPasscodeReqType,
    ChangeConsumerPasscodeResType,
    GetDevicesListReqType,
    RemoveDeviceReqType,
    ConsumerPrivilegeReqType,
    InitiateAbsherChangeMobileVerificationReqType,
    ConfirmAbsherChangeMobileVerificationReqType,
    ExecuteARBChangeMobileVerificationReqType, ValidateMobileChangeReqType, ChangeMobileNumberReqType,
    ConsumerPrivilegeResType,
} from './authentication.types';
import type {APIResponseHeaderType, APIResponseStructureType, APIResponseType} from '../util/types';
import type {CreditCardTransactionsInquiryResType} from './cards.types';

class AuthenticationMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }

    async loginMappingReq(req: LoginReqType): any {
        const passcode = await Util.Functions.RSAEncryption(req.passCode);
        return ({
            passCode: passcode,
        });
    }

    loginMappingRes(res: APIResponseStructureType): any {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return ({
            withError: false,
            body: {
                consumerId: body.consumerId,
                userId: body.userId,
                consumerName: body.consumerName,
                consumerStatus: body.consumerStatus,
                mobileNumber: body.mobileNumber,
                wallets: body.wallets.map(wallet => ({
                        id: wallet.walletNumber,
                        type: wallet.walletType,
                        tier: wallet.walletTier,
                    }),
                ),
                kycStatus: body.kycStatus,
                kycDate: body.kycDate,
                idValidationStatus: body.IdValidationStatus,
                idExpiryStatus: body.IdExpiryStatus,
                refreshSecurityToken: httpHeader.refreshSecurityToken ? httpHeader.refreshSecurityToken : '',
                securityToken: httpHeader.securityToken ? httpHeader.securityToken : '',
                principleId: httpHeader.principleId,
                principleType: httpHeader.principleType,
                sessionId: httpHeader.sessionId,
            },
        });

    }


    consumerPreLoginReq(req: ConsumerPreLoginReqType): * {
        return ({
            poi: {
                poiNumber: req.poiNum,
                poiType: Util.Functions.GetIDType(req.poiNum),
            },
            mobileNumber: req.mobile,
        });
    }

    consumerPreLoginRes(res: APIResponseStructureType): APIResponseType & { body: ConsumerPreLoginResType } {
        const body = res.body;
        const header = res.header;
        console.log(body, header);
        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return ({
            withError: false,
            body: {
                isRegistered: body.isRegistered,
                isMobileChanged: body.isMobileChanged,
                isResetPasswordRequired: body.isResetPasswordRequired,
                isBlocked: body.isBlocked,
            },
        });
    }


    async consumerOnBoardingReq(req: ConsumerOnBoardingReqType) {
        const passcode = await Util.Functions.RSAEncryption(req.passCode);
        return ({
            poi: {
                poiNumber: req.poiNum,
                poiType: Util.Functions.GetIDType(req.poiNum),
            },
            mobileNumber: req.mobileNumber,
            passCode: passcode,
            otpReference: req.OTPRefrence,
        });
    }

    //todo check with BE what are the expected walletTiers
    consumerOnBoardingRes(res: APIResponseStructureType): APIResponseType & { body: ConsumerOnBoardingResType } {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;
        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return ({
            withError: false,
            body: {
                consumerId: body.consumerId,
                walletNum: body.walletNumber,
                walletTier: body.walletTier,
                deviceToken: httpHeader.deviceToken,
                securityToken: httpHeader.securityToken,
            },
        });
    }

    initiateAbsherConsumerVerificationReq(req: InitiateAbsherConsumerVerificationReqType) {
        return ({
            consumerId: req.consumerId,
        });
    }

    initiateAbsherConsumerVerificationRes(res: APIResponseStructureType): APIResponseType & { body: InitiateAbsherConsumerVerificationResType } {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    otpReference: body.otpReference,
                    otpEcho: body.otpEcho,
                    otpToken: httpHeader.otpToken,
                },
            }
        );
    }

    confirmAbsherConsumerVerificationReq(req: ConfirmAbsherConsumerVerificationReqType): * {
        return ({
            consumerId: req.consumerId,
            otpReference: req.otpReference,
            otpEcho: req.otpEcho,
            otpValue: req.otpValue,
        });
    }


    initiateARBConsumerVerificationReq(req: InitiateARBConsumerVerificationReqType): * {
        return ({
            consumerId: req.consumerId,
        });
    }

    initiateARBConsumerVerificationRes(res: APIResponseStructureType): APIResponseType & { body: InitiateARBConsumerVerificationResType } {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    isVerified: body.status === '001',
                },
            }
        );
    }

    //todo check with BE what are the expected Statuses
    confirmAbsherConsumerVerificationRes(res: APIResponseStructureType): APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: body.status,
            }
        );
    }

    confirmARBConsumerVerificationReq(req: ConfirmAbsherConsumerVerificationReqType): * {
        return ({
            consumerId: req.consumerId,
            otpReference: req.otpReference,
            otpEcho: req.otpEcho,
            otpValue: req.otpValue,
        });
    }

    //todo check with BE what are the expected Statuses
    confirmARBConsumerVerificationRes(res: APIResponseStructureType): APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: body.status,
            }
        );
    }


    executeYakeenConsumerVerificationReq(req: ExecuteYakeenConsumerVerificationReqType) {
        return ({
            consumerId: req.consumerId,
            dateOfBirth: req.dateOfBirth,
            idExpiryDate: req.idExpiryDate,
        });
    }

    //todo what are the expected statuses - check with BE
    executeYakeenConsumerVerificationRes(res: APIResponseStructureType): APIResponseType & { body: ExecuteYakeenConsumerVerificationResType } {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: body.status,
            }
        );
    }

    updateKYCReq(req: UpdateKYCReqType) {
        return ({
            additionalIncomeSource: req.additionalIncomeSource,
            basicIncomeSource: req.basicIncomeSource?.toString(),
            email: req.email,
            employer: req.employer,
            incomeRange: req.incomeRange?.toString(),
            jobCategory: req.jobCategory?.toString(),
            jobTitle: req.jobTitle,
        });
    }

    //todo check the consumer status.
    updateKYCRes(res: APIResponseStructureType): APIResponseType & { body: string } {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: body.consumerStatus,
            }
        );
    }

    generateOTPReq(req: GenerateOTPReqType) {
        return ({
            mobileNumber: req.mobileNumber,
            parameters: {
                additionalProp1: 'string',
                additionalProp2: 'string',
                additionalProp3: 'string',
            },
            purpose: req.purpose,
        });
    }

    generateOTPRes(res: APIResponseStructureType): APIResponseType & { body: GenerateOTPResType } {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    OTPReference: body.otpReference,
                    OTPToken: httpHeader.otpToken,
                },
            }
        );
    }


    resendOTPReq(req: ResendOTPReqType) {
        return ({
            mobileNumber: req.mobileNumber,
            otpReference: req.otpRef,
            parameters: {
                additionalProp1: 'string',
                additionalProp2: 'string',
                additionalProp3: 'string',
            },
            purpose: req.purpose,
        });
    }

    resendOTPRes(res: APIResponseStructureType): APIResponseType & { body: ResendOTPResType } {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    reference: body.otpReference,
                    OTPToken: httpHeader.otpToken,
                },
            }
        );
    }

    validateOTPReq(req: ValidateOTPReqType) {
        return ({
            mobileNumber: req.mobileNumber,
            otp: req.otp,
            otpReference: req.otpRef,
            parameters: {
                additionalProp1: 'string',
                additionalProp2: 'string',
                additionalProp3: 'string',
            },
            purpose: req.purpose,
        });
    }

    validateOTPRes(res: APIResponseStructureType): APIResponseType & { body: ValidateOTPResType } {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    otpToken: httpHeader.otpToken,
                },
            }
        );
    }


    async consumerRegisterDeviceReq(req: ConsumerRegisterDeviceReqType): any {
        const passcode = await Util.Functions.RSAEncryption(req.passcode);
        return ({
            poi: {
                poiNumber: Util.Functions.GetValue(req.poiNum),
                poiType: req.poiNum ? Util.Functions.GetIDType(req.poiNum) : '',
            },
            mobileNumber: Util.Functions.GetValue(req.mobile),
            passCode: passcode,
        });
    }

    consumerRegisterDeviceRes(res): { body: ConsumerRegisterDeviceResType | null } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return ({
            withError: false,
            body: {
                deviceToken: httpHeader.deviceToken,
                refreshDeviceToken: httpHeader.refreshDeviceToken,
            },
        });

    }

    //todo handle session timeout
    refreshSessionToken(res: *): { body: RefreshSessionResType | null } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return ({
            withError: false,
            body: {},
        });

    }

    passwordResetAuthorizationReq(req: PasswordResetAuthorizationReqType) {

        return ({

            mobileNumber: req.mobileNumber,


            poi: {
                poiNumber: req.poiNumber,
                poiType: Util.Functions.GetIDType(req.poiNumber),
            },


            validationFields: req.validationFields,
        });
    }

    passwordResetAuthorizationRes(res: *): { body: PasswordResetAuthorizationResType | null } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return ({
            withError: false,
            body: {
                OTPToken: httpHeader.otpToken,
            },
        });

    }

    passwordResetRulesInquiryReq(req: PasswordResetRulesInquiryReqType) {
        if (req.isLogedIn) {
            return ({
                mobileNumber: req.mobileNumber,
                'poi.number': req['poi.number'],
                'poi.type': Util.Functions.GetIDType(req['poi.number']),

            });
        }
        return ({

            mobileNumber: req.mobileNumber,
            'poi.number': req['poi.number'],
            'poi.type': Util.Functions.GetIDType(req['poi.number']),


        });

    }


    passwordResetRulesInquiryRes(res: *): { body: PasswordResetRulesInquiryResType | null } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }


        return ({
            isAllowed: body.isAllowed,
            isOTPRequired: body.isOTPRequired,
            validationFields: body?.validationFields?.map(element => element),

        });

    }

    async changeConsumerPasscodeReq(req: ChangeConsumerPasscodeReqType) {
        const currentPass = Util.Functions.RSAEncryption(req.currentPasscode);
        const newPass = Util.Functions.RSAEncryption(req?.newPasscode);
        return ({
            action: req.action,
            currentPasscode: currentPass,
            newPasscode: newPass,
            userName: req.userName,

        });

    }

    changeConsumerPasscodeRes(res: *): { body: ChangeConsumerPasscodeResType | null } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({

            withError: false,
            body: {},
        });

    }

    getDevicesListReq(req: GetDevicesListReqType) {
        return ({
            'poi.number': req.poiNumber,
            'poi.type': Util.Functions.GetIDType(req.poiNumber),
        });
    }

    getDevicesListRes(res: any) {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: body.userDevices.map(device => ({
                id: device.id,
                deviceToken: device.deviceToken,
                lastSeenDateTime: device.lastSeenDateAndTime,
                name: device.name,
                os: device.os,
            })),
        });
    }

    removeDeviceReq(req: RemoveDeviceReqType) {
        return ({

            removalType: req.removalType,
            poi: {
                poiNumber: req.poiNumber,
                poiType: Util.Functions.GetIDType(req.poiNumber),
            },

        });
    }

    removeDeviceRes(res: any) {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {
                isSuccess: body.status === '000',
            },
        });
    }

    initiateAbsherChangeMobileVerificationReq(req: InitiateAbsherChangeMobileVerificationReqType) {
        return ({
            newMobileNumber: req.newMobile,
            poi: {
                poiNumber: req.consumerId,
                poiType: Util.Functions.GetIDType(req.consumerId),
            },

        });
    }

    initiateAbsherChangeMobileVerificationRes(res: any) {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {
                otpReference: body.otpReference,
                otpToken: httpHeader.otpToken,
                status: body.status,

            },
        });
    }

    confirmAbsherChangeMobileVerificationReq(req: ConfirmAbsherChangeMobileVerificationReqType) {
        return ({
            newMobileNumber: req.newMobileNumber,
            otpReference: req.otpReference,
            otpValue: req.otpValue,
        });
    }

    confirmAbsherChangeMobileVerificationRes(res: any) {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {
                status: body.status,

            },
        });
    }

    executeARBChangeMobileVerificationReq(req: ExecuteARBChangeMobileVerificationReqType) {
        return ({
            newMobileNumber: req.newMobileNumber,
            poi: {
                poiNumber: req.consumerId,
                poiType: Util.Functions.GetIDType(req.consumerId),
            },
        });
    }

    executeARBChangeMobileVerificationRes(res: any) {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {
                status: body.status,

            },
        });
    }

    validateMobileChangeReq(req: ValidateMobileChangeReqType) {
        return ({
            newMobileNumber: req.newMobileNumber,
            poi: {
                poiNumber: req.consumerId,
                poiType: Util.Functions.GetIDType(req.consumerId),
            },
        });
    }

    validateMobileChangeRes(res: any) {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {
                changeRule: body.changeRule,

            },
        });
    }

    changeMobileReq(req: ChangeMobileNumberReqType) {
        return ({
            newMobileNumber: req.newMobileNumber,
            poi: {
                poiNumber: req.consumerId,
                poiType: Util.Functions.GetIDType(req.consumerId),
            },
        });
    }

    changeMobileRes(res: any) {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {},
        });
    }

    async consumerPrivilegeReq(req: ConsumerPrivilegeReqType) {
        const password = Util.Functions.RSAEncryption(req.password);
        return ({
            userName: req.userName,
            password: password,


        });
    }

    consumerPrivilegeRes(res: any): { body: ConsumerPrivilegeResType } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {
                userId: body.userId,
                phoneNumber: body.phoneNumber,
                firstName: body.firstName,
                familyName: body.familyName,
                email: body.email,
                partyId: body.partyId,
            },
        });
    }

}

export default AuthenticationMapping;
