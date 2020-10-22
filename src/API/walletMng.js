import API from "./index";
import axios from "axios";
import {GENERAL_ISSUE_CUSTOM, INTERNET_CONNECTION_FAILED} from "./_errorCodes";
import type {Login_API_Type} from "./authentication";
import {Util} from "../util";
import AsyncStorage from "@react-native-community/async-storage";

const WalletMng = (): void => {

}


export type GetWalletDtsType = {
    authToken: string,
    walletNumber: string,
    walletType: string,
    iban: number,
    firstName: string,
    fatherName: string,
    grandFatherName: string,
    nickname: string,
    familyName: string,
    fullName: string,
    profImage: string,
    poiInfo: { POI: { POINum: string, POIType: string }, POIExpDt: string, POIExpDtHjr: string },
    balance: string,
}
export const GetWalletDts = (mobile: string, userId: string, type: 'full' | 'summary' = 'summary'): Promise<GetWalletDtsType> => {
    const FUNCTION_URL = '/APWalletDtlsInq';

    const reqData = {};
    if (mobile) {
        reqData.MobileNum = mobile;
    } else {
        reqData.POI = {
            POINum: userId,
            POIType: Util.Functions.GetIDType(userId)
        }
    }

    const requestData = {
        APWalletDtlsInqRq: {
            Body: {
                ...reqData
            },
            MsgRqHdr: API._GenerateAPIHeader({functionID: type === 'full' ? '79000500' : '79000600'})
        }
    };


    const request = axios.post(`${API.API_URL_SIT}${FUNCTION_URL}`, requestData);
    return request.then(({data: {APWalletDtlsInqRs}, headers: {authorization}}) => {
        const validationResult = API._ValidateResponse(APWalletDtlsInqRs);
        if (validationResult !== null) return Promise.reject(validationResult);
        const responseData = {
            mobile: APWalletDtlsInqRs.Body.WalletDtls.UsrContactInfo.MobileNum,
            authToken: authorization,
            walletNumber: APWalletDtlsInqRs.Body.WalletDtls.WalletNum,
            walletType: APWalletDtlsInqRs.Body.WalletDtls.WalletType,
            iban: APWalletDtlsInqRs.Body.WalletDtls.VIBAN,
            firstName: APWalletDtlsInqRs.Body.WalletDtls.UsrNameDtls.FirstName,
            fatherName: APWalletDtlsInqRs.Body.WalletDtls.UsrNameDtls.FatherName,
            grandFatherName: APWalletDtlsInqRs.Body.WalletDtls.UsrNameDtls.GrandFatherName,
            nickname: APWalletDtlsInqRs.Body.WalletDtls.UsrNameDtls.NickName,
            familyName: APWalletDtlsInqRs.Body.WalletDtls.UsrNameDtls.FamilyName,
            fullName: APWalletDtlsInqRs.Body.WalletDtls.UsrNameDtls.FullName,
            profImage: APWalletDtlsInqRs.Body.WalletDtls.ProfImage,
            poiInfo: APWalletDtlsInqRs.Body.WalletDtls.POIInfo,
            poiNumber: APWalletDtlsInqRs.Body.WalletDtls.POIInfo.POI.POINum,
            balance: APWalletDtlsInqRs.Body.WalletDtls.CurrBal,
            biometricEnabled: APWalletDtlsInqRs.Body.BioRecognition === "Y",
            walletTier: APWalletDtlsInqRs.Body.WalletDtls.WalletTier,
        };
        return Promise.resolve(responseData);
    }, (e) => {
        console.log(e);
        if (e.response && e.response.status === 500) {
            return Promise.reject(INTERNET_CONNECTION_FAILED)
        } else {
            return Promise.reject(GENERAL_ISSUE_CUSTOM);
        }
    })
}

export const WalletManage = (mobile: string, password: string, userId: string, preferLang: string = "EN", walletNum, userDetails: { bioEnabled: boolean } = {}, type: 'init' | 'confirm' | 'update'): * => {
    const FUNCTION_URL = '/APWalletMng';


    const requestData = {
        APWalletMngRq: {
            Body: {
                OTP: "1234",
                BioRecognition: userDetails.bioEnabled || "",
                WalletRqDtls: {
                    WalletType: "C",
                    WalletNum: walletNum,
                    UsrNameDtls: {
                        FullName: ""
                    },
                    UsrContactInfo: {
                        PreferLang: preferLang,
                        Addr: "",
                        PostalCode: "",
                        City: "",
                        MobileNum: mobile
                    },
                    POIInfo: {
                        POI: {
                            POINum: userId,
                            POIType: Util.Functions.GetIDType(userId)
                        }
                    },
                    UsrCredentials: {
                        LoginName: mobile,
                        LoginPswd: password
                    }
                }
            },
            MsgRqHdr: API._GenerateAPIHeader({functionID: type === 'init' ? '80000100' : type === 'confirm' ? '80000101' : '80000200'})
        }
    };


    const request = axios.post(`${API.API_URL_SIT}${FUNCTION_URL}`, requestData);
    return request.then(({data: {APWalletMngRs}, headers: {authorization}}) => {
        const validationResult = API._ValidateResponse(APWalletMngRs);
        if (validationResult !== null) return Promise.reject(validationResult);
        const responseData = {
            authToken: authorization,
            walletNumber: APWalletMngRs.Body.WalletDtls.WalletNum,
            walletType: APWalletMngRs.Body.WalletDtls.WalletType,
            mobile: APWalletMngRs.Body.WalletDtls.UsrContactInfo.MobileNum,
            POINum: APWalletMngRs.Body.WalletDtls.POIInfo.POI.POINum,
            POIType: APWalletMngRs.Body.WalletDtls.POIInfo.POI.POIType,
        };
        return Promise.resolve(responseData);
    }, (e) => {
        console.log(e);
        if (e.response && e.response.status === 500) {
            return Promise.reject(INTERNET_CONNECTION_FAILED)
        } else {
            return Promise.reject(GENERAL_ISSUE_CUSTOM);
        }
    })
};


export const TierManage = (userId: string, POINum, expiryDate, walletNum, userDetails): * => {
    const FUNCTION_URL = '/APWalletTierMng';

    const requestData = {
        APWalletTierMngRq: {
            Body: {
                WalletDtls: {
                    AlinmaId: userDetails.CICNumber,
                    WalletNum: walletNum,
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
                            POINum: POINum,
                            POIType: Util.Functions.GetIDType(POINum),
                        },
                        POIExpDt: expiryDate || '2022-10-10',
                        POIExpDtHjr: "2022-10-10",
                    },
                    UsrNameDtls: {
                        FamilyName: userDetails.lastEnglishName || userDetails.englishFamilyName || "",
                        FatherName: userDetails.secondEnglishName || userDetails.englishFatherName || "",
                        FirstName: userDetails.firstEnglishName || userDetails.englishFirstName || "",
                        GrandFatherName: userDetails.thirdEnglishName || userDetails.englishGrandFatherName || "",
                        FullName: userDetails.englishName || `${userDetails.firstEnglishName} ${userDetails.secondEnglishName} ${userDetails.lastEnglishName}` || "",
                    },
                    UsrNameDtlsAr: {
                        FamilyName: userDetails.lastArabicName || userDetails.arabicFamilyName ||  "",
                        FatherName: userDetails.secondArabicName || userDetails.arabicFamilyName || "",
                        FirstName: userDetails.firstArabicName || userDetails.arabicFamilyName || "",
                        GrandFatherName: userDetails.thirdArabicName || userDetails.arabicFamilyName || "",
                        FullName: userDetails.arabicName || `${userDetails.firstArabicName} ${userDetails.secondArabicName} ${userDetails.lastArabicName}` || "",
                    },
                }
            },
            MsgRqHdr: API._GenerateAPIHeader({functionID: '80010600'})
        }
    };


    const request = axios.post(`${API.API_URL_SIT}${FUNCTION_URL}`, requestData);
    return request.then(({data: {APWalletTierMngRs}, headers: {authorization}}) => {
        const validationResult = API._ValidateResponse(APWalletTierMngRs);
        if (validationResult !== null) return Promise.reject(validationResult);
        AsyncStorage.setItem('name', userDetails.firstEnglishName);
        AsyncStorage.setItem('name_ar', userDetails.firstArabicName);
        return Promise.resolve(APWalletTierMngRs);
    }, (e) => {
        console.log(e);
        if (e.response && e.response.status === 500) {
            return Promise.reject(INTERNET_CONNECTION_FAILED)
        } else {
            return Promise.reject(GENERAL_ISSUE_CUSTOM);
        }
    })
};


export const CreatePayment = (amount: string, walletNum: string): * => {
    const FUNCTION_URL = '/APCardPmt';


    const requestData = {
        APCardPmtRq: {
            Body: {
                WalletNum: walletNum.toString(),
                TrnAmt: amount.toString(),
                FeeAmt: "",
                VATAmt: "",
            },
            MsgRqHdr: API._GenerateAPIHeader({functionID: "79500900"})
        }
    };


    const request = axios.post(`${API.API_URL_SIT}${FUNCTION_URL}`, requestData);
    return request.then(({data: {APCardPmtRs}, headers: {authorization}}) => {
        const validationResult = API._ValidateResponse(APCardPmtRs);
        if (validationResult !== null) return Promise.reject(validationResult);
        const responseData = {
            txnNum: APCardPmtRs.Body.MADATrnRefNum,
        };
        return Promise.resolve(responseData);
    }, (e) => {
        console.log(e);
        if (e.response && e.response.status === 500) {
            return Promise.reject(INTERNET_CONNECTION_FAILED)
        } else {
            return Promise.reject(GENERAL_ISSUE_CUSTOM);
        }
    })
};

export const CheckPaymentStatus = (walletNum: string, txn: string): * => {
    const FUNCTION_URL = '/APCardPmtStatusInq';


    const requestData = {
        APCardPmtStatusInqRq: {
            Body: {
                WalletNum: walletNum.toString(),
                MADATrnRefNum: txn.toString()
            },
            MsgRqHdr: API._GenerateAPIHeader({functionID: "79010500",WalletNum:walletNum})
        }
    };


    const request = axios.post(`${API.API_URL_SIT}${FUNCTION_URL}`, requestData);
    return request.then(({data: {APCardPmtStatusInqRs}, headers: {authorization}}) => {
        console.log(APCardPmtStatusInqRs);
        const validationResult = API._ValidateResponse(APCardPmtStatusInqRs);
        if (validationResult !== null) return Promise.reject(validationResult);
        const responseData = {
            txnNum: APCardPmtStatusInqRs.Body.TrnId,
            amt: APCardPmtStatusInqRs.Body.TotalTrnAmt,
            statusDesc: APCardPmtStatusInqRs.Body.TrnStatusDesc,
        };
        return Promise.resolve(responseData);
    }, (e) => {
        console.log(e);
        if (e.response && e.response.status === 500) {
            return Promise.reject(INTERNET_CONNECTION_FAILED)
        } else {
            return Promise.reject(GENERAL_ISSUE_CUSTOM);
        }
    })
};


