import type {APIResponseType} from "../util/types";
import {Util} from "../util";

class AuthenticationMapping {
    validate: (req: Object)=>*;

    constructor(validateFun) {
        this.validate = validateFun;
    }

    loginMappingReq(req: { mobile: string, id: string, passcode: string }) {
        const reqData = {
            "poi": {
                "poiNumber": req.id,
                "poiType": Util.Functions.GetIDType(req.id)
            },
            "mobileNumber": req.mobile,
            "passCode": req.passcode
        };

        return reqData
    }

    loginMappingRes(res, resContainerTag): APIResponseType {
        const data = res.data[resContainerTag];
        const body = data.Body;
        const headers = res.headers;

        const validate = this.validate(data);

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


    OTPMappingReq(req: { mobile: string, walletNum: string }) {
        const requestData = {
            MobileNum: req.mobile,
            EventCode: '591',
            WalletNum: req.walletNum
        }
        return requestData
    }

    OTPMappingRes(res, resContainerTag): APIResponseType {
        const data = res.data[resContainerTag];
        const body = data.Body;
        const headers = res.headers;

        const validate = this.validate(data);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
        }

        return ({
            withError: false,
            body: body
        })
    }

    validateOTPMappingReq(req: { mobile: string, walletNum: string, otp: string, otpRef: string }) {
        const requestData = {
            MobileNum: req.mobile,
            WalletNum: req.walletNum,
            OTPInfo: {
                OTP: req.otp,
                OTPRef: req.otpRef
            }
        }
        return requestData
    }

    validateOTPMappingRes(res, resContainerTag): APIResponseType {
        const data = res.data[resContainerTag];
        const body = data.Body;
        const headers = res.headers;

        const validate = this.validate(data);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null
            })
        }

        return ({
            withError: false,
            body: {}
        })
    }

}

export default AuthenticationMapping
