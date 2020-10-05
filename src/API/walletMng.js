import API from "./index";
import axios from "axios";
import {GENERAL_ISSUE_CUSTOM, INTERNET_CONNECTION_FAILED} from "./_errorCodes";
import type {Login_API_Type} from "./authentication";
import {Util} from "../util";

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
            POIType: Util.GetIDType(userId)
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
            balance: APWalletDtlsInqRs.Body.WalletDtls.CurrBal,
            biometricEnabled: APWalletDtlsInqRs.Body.BioRecognition,
            walletTier : APWalletDtlsInqRs.Body.WalletDtls.WalletTier,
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

export const WalletManage = (mobile: string, password: string, userId: string, preferLang: string = "EN", walletNum, type: 'init' | 'confirm'): * => {
    const FUNCTION_URL = '/APWalletMng';


    const requestData = {
        APWalletMngRq: {
            Body: {
                OTP: "1234",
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
                            POIType: Util.GetIDType(userId)
                        }
                    },
                    UsrCredentials: {
                        LoginName: mobile,
                        LoginPswd: password
                    }
                }
            },
            MsgRqHdr: API._GenerateAPIHeader({functionID: type === 'init' ? '80000100' : '80000101'})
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
}
