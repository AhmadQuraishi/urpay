import {Util} from "../util";
import type {APIResponseType, ManageTierReqType, ManageWalletReqType} from "../util/types";

class WalletMngMapping {
    getWalletDtsReq(req) {
        const reqData = {};
        if (req.mobile) {
            reqData.MobileNum = req.mobile;
        } else {
            reqData.POI = {
                POINum: req.userId,
                POIType: Util.Functions.GetIDType(req.userId)
            }
        }
        return (reqData);
    }

    getWalletDtsRes(res, resContainerTag): APIResponseType {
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
                mobile: body.WalletDtls.UsrContactInfo.MobileNum,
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
                poiNumber: body.WalletDtls.POIInfo.POI.POINum,
                balance: body.WalletDtls.CurrBal,
                biometricEnabled: body.BioRecognition === "Y",
                walletTier: body.WalletDtls.WalletTier,
            }
        })

    }

    walletManageReq(req: ManageWalletReqType) {
        const requestData = {
            OTP: req.otp,
            BioRecognition: req.isBioEnabled || "",
            WalletRqDtls: {
                WalletType: req.walletType || "",
                WalletNum: req.walletNum,
                UsrNameDtls: {
                    FullName: ""
                },
                UsrContactInfo: {
                    PreferLang: req.preferLang || "",
                    Addr: "",
                    PostalCode: "",
                    City: "",
                    MobileNum: req.mobile || ""
                },
                POIInfo: {
                    POI: {
                        POINum: req.userId,
                        POIType: Util.Functions.GetIDType(req.userId)
                    }
                },
                UsrCredentials: {
                    LoginName: req.mobile,
                    LoginPswd: req.password
                }
            }
        }
        return requestData
    }

    walletManageRes(res, resContainerTag): * {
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
                walletNumber: body.WalletDtls.WalletNum,
                walletType: body.WalletDtls.WalletType,
                mobile: body.WalletDtls.UsrContactInfo.MobileNum,
                POINum: body.WalletDtls.POIInfo.POI.POINum,
                POIType: body.WalletDtls.POIInfo.POI.POIType,
            }
        })

    }

    tierManageReq(req: ManageTierReqType) {
        const requestData = {
            WalletDtls: {
                AlinmaId: req.cicNumber,
                WalletNum: req.walletNum,
                WalletTier: "G",
                BirthDt: "1994-09-25",
                BirthDtHjr: "1938-05-05",
                Gender: "M",
                IAMVerifiedDt: "2020-10-10",
                IAMVerifiedFlg: "Y",
                Nationality: "Saudi Arabia",
                NationalityCode: "SA",

                POIInfo: {
                    POI: {
                        POINum: req.poiNum,
                        POIType: Util.Functions.GetIDType(req.poiNum),
                    },
                    POIExpDt: req.expiryDate || '2022-10-10',
                    POIExpDtHjr: "2022-10-10",
                },
                UsrNameDtls: {
                    FamilyName: req.userNameDtlsEn.familyName || "",
                    FatherName: req.userNameDtlsEn.fatherName || "",
                    FirstName: req.userNameDtlsEn.firstName || "",
                    GrandFatherName: req.userNameDtlsEn.grandFatherName || "",
                    FullName: `` || "",
                },
                UsrNameDtlsAr: {
                    FamilyName: req.userNameDtlsAr.familyName || "",
                    FatherName: req.userNameDtlsAr.fatherName || "",
                    FirstName: req.userNameDtlsAr.firstName || "",
                    GrandFatherName: req.userNameDtlsAr.grandFatherName || "",
                    FullName: `` || "",
                },
            }
        }
        return requestData
    }

    tierManageRes(res, resContainerTag): * {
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

export default WalletMngMapping