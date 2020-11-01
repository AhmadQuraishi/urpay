import type {APIResponseType} from "../util/types";
import {Util} from "../util";

class AuthenticationMapping {
    validate: (req: Object)=>*;

    constructor(validateFun) {
        this.validate = validateFun;
    }

    loginMappingReq(req: { mobile: string, password: string }) {
        const reqData = {};
        if (mobile) {
            reqData.MobileNum = mobile;
        } else {
            reqData.POI = {
                POINum: userId,
                POIType: Util.Functions.GetIDType(userId)
            }
        }


        return requestData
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
                authToken: headers.authorization,
                walletNumber: body.WalletDtls.WalletNum,
                walletType: body.WalletDtls.WalletType,
                iban: body.WalletDtls.VIBAN,
                firstName: body.WalletDtls.UsrNameDtls.FirstName,
                fatherName: body.WalletDtls.UsrNameDtls.FatherName,
                grandFatherName: body.WalletDtls.UsrNameDtls.GrandFatherName,
                nickname: body.WalletDtls.UsrNameDtls.NickName,
                familyName: body.WalletDtls.UsrNameDtls.FamilyName,
                fullName: body.WalletDtls.UsrNameDtls.FullName,
                profImage: body.WalletDtls.ProfImage,
                poiInfo: body.WalletDtls.POIInfo,
                balance: body.WalletDtls.CurrBal
            }
        })

    }


    OTPMappingReq(req:{mobile:string, walletNum:string}){
        const requestData = {
            MobileNum:req.mobile,
            EventCode:'591',
            WalletNum:req.walletNum
        }
        return requestData
    }

    OTPMappingRes(res, resContainerTag):APIResponseType{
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

        return({
            withError:false,
            body:body
        })
    }

    validateOTPMappingReq(req:{mobile:string, walletNum:string, otp:string, otpRef:string}){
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

    validateOTPMappingRes(res, resContainerTag):APIResponseType{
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

        return({
            withError:false,
            body: {

            }
        })
    }

}

export default AuthenticationMapping