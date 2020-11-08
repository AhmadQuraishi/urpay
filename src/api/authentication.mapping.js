import type {APIResponseStructureType, APIResponseType} from "../util/types";
import {Util} from "../util";
import type {
    ConfirmAbsherConsumerVerificationReqType,
    ConsumerOnBoardingReqType,
    ConsumerOnBoardingResType,
    ExecuteYakeenConsumerVerificationReqType,
    ExecuteYakeenConsumerVerificationResType,
    InitiateAbsherConsumerVerificationResType,
    InitiateARBConsumerVerificationResType,
    LoginReqType,
    LoginResType, UpdateKYCReqType
} from "./_types";

class AuthenticationMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun) {
        this.validate = validateFun;
    }

    loginMappingReq(req: LoginReqType) {
        return ({
            poi: {
                poiNumber: req.poiNum,
                poiType: Util.Functions.GetIDType(req.poiNum)
            },
            mobileNumber: req.mobileNumber,
            passCode: req.passCode
        })
    }

    loginMappingRes(res): APIResponseType & { body: LoginResType } {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
        }

        return ({
            withError: false,
            body: {
                consumerId: body.consumerId,
                consumerName: body.consumerName,
                consumerStatus: body.consumerStatus,
                mobileNumber: body.mobileNumber,
                walletNumber: body.walletNumber,
                walletType: body.walletType,
                walletTier: body.walletTier,
                kycStatus: body.kycStatus,
                kycDate: body.kycDate,
                validIdStatus: body.IdValidationStatus === 'Valid',
                validIdExpiry: body.IdExpiryStatus === 'Valid',

            }
        })

    }


    consumerOnBoardingReq(req: ConsumerOnBoardingReqType) {
        return ({
            poi: {
                poiNumber: req.poiNum,
                poiType: Util.Functions.GetIDType(req.poiNum)
            },
            mobileNumber: req.mobileNumber,
            passCode: req.passCode,
            OTPRefrence: req.OTPRefrence
        })
    }

    //todo check with BE what are the expected walletTiers
    consumerOnBoardingRes(res): APIResponseType & { body: ConsumerOnBoardingResType } {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
        }

        return ({
            withError: false,
            body: {
                consumerId: res.consumerId,
                walletNum: res.walletNumber,
                walletTier: res.walletTier

            }
        })
    }

    initiateAbsherConsumerVerificationRes(res): APIResponseType & { body: InitiateAbsherConsumerVerificationResType } {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
        }

        return (
            {
                withError: false,
                body: {
                    otpReference: res.otpReference,
                    otpEcho: res.otpEcho
                }
            }
        )
    }

    confirmAbsherConsumerVerificationReq(req: ConfirmAbsherConsumerVerificationReqType): * {
        return ({
            otpReference: req.otpReference,
            otpEcho: req.otpEcho,
            otpValue: req.otpValue
        })
    }


    initiateARBConsumerVerificationReq(req): * {
        return ({})
    }

    initiateARBConsumerVerificationRes(res): APIResponseType & { body: InitiateARBConsumerVerificationResType } {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
        }

        return (
            {
                withError: false,
                body: {
                    otpReference: res.otpReference,
                    otpEcho: res.otpEcho
                }
            }
        )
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
                body: null
            })
        }

        return (
            {
                withError: false,
                body: body.status
            }
        )
    }

    confirmARBConsumerVerificationReq(req: ConfirmAbsherConsumerVerificationReqType): * {
        return ({
            otpReference: req.otpReference,
            otpEcho: req.otpEcho,
            otpValue: req.otpValue
        })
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
                body: null
            })
        }

        return (
            {
                withError: false,
                body: body.status
            }
        )
    }


    executeYakeenConsumerVerificationReq(req: ExecuteYakeenConsumerVerificationReqType) {
        return ({
            dateOfBirth: req.dateOfBirth
        })
    }

    //todo what are the expected statuses - check with BE
    executeYakeenConsumerVerificationRes(res): APIResponseType & { body: ExecuteYakeenConsumerVerificationResType } {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
        }

        return (
            {
                withError: false,
                body: body.status
            }
        )
    }

    updateKYCReq(req: UpdateKYCReqType) {
        return ({
            email: req.email,
            incomeRange: {
                minAmount: req.incomeMinAmt,
                maxAmount: req.incomeMaxAmt,
                currency: req.currency
            },
            jobDescription: req.jobDescription
        })
    }

    updateKYCRes(res): APIResponseType & { body: string } {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
        }

        return (
            {
                withError: false,
                body: body.consumerStatus
            }
        )
    }


}

export default AuthenticationMapping
