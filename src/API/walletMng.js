import API from "./index";
import axios from "axios";
import {Util} from "../util";
import AsyncStorage from "@react-native-community/async-storage";
import type {APIHeaderType, GetWalletDetailsResType, ManageTierReqType, ManageWalletReqType} from "../util/types";
import WalletMngMapping from "./walletMng.mapping";


class WalletManage extends WalletMngMapping {

    validate: (req: Object)=>*;

    constructor(validationFunction, callAPI) {
        super(validationFunction);
        this.CallAPI = callAPI;
    }

    async getWalletDts(mobile: string, userId: string, type: 'full' | 'summary' = 'summary'): Promise<GetWalletDetailsResType> {
        const FUNCTION_URL = 'APWalletDtlsInq';
        const apiReqObjectContainer = 'APWalletDtlsInqRq';
        const apiResObjectContainer = 'APWalletDtlsInqRs';
        const functionCode = type === 'full' ? '79000500' : '79000600';

        const requestData = this.getWalletDtsReq({mobile, userId, type});
        const msgRqHdr: APIHeaderType = {functionID: functionCode}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, apiReqObjectContainer, requestData, msgRqHdr);
            return Promise.resolve(this.getWalletDtsRes(response, apiResObjectContainer));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async manageWallet(args:ManageWalletReqType){
        const FUNCTION_URL = 'APWalletMng';
        const apiReqObjectContainer = 'APWalletMngRq';
        const apiResObjectContainer = 'APWalletMngRs';
        const functionCode = type === 'init' ? '80000100' : type === 'confirm' ? '80000101' : '80000200';
    
        const requestData = this.walletManageReq(args);
        const msgRqHdr: APIHeaderType = {functionID: functionCode}
    
        try {
            const response = await this.CallAPI('post', FUNCTION_URL, apiReqObjectContainer, requestData, msgRqHdr);
            return Promise.resolve(this.walletManageRes(response, apiResObjectContainer));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async manageTier(args:ManageTierReqType){
        const FUNCTION_URL = 'APWalletTierMng';
        const apiReqObjectContainer = 'APWalletTierMngRq';
        const apiResObjectContainer = 'APWalletTierMngRs';
        const functionCode = '80010600';
    
        const requestData = this.tierManageReq(args);
        const msgRqHdr: APIHeaderType = {functionID: functionCode}
    
        try {
            const response = await this.CallAPI('post', FUNCTION_URL, apiReqObjectContainer, requestData, msgRqHdr);
            return Promise.resolve(this.tierManageRes(response, apiResObjectContainer));
        } catch (e) {
            return Promise.reject(e);
        }
    }
}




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
                        FamilyName: userDetails.lastArabicName || userDetails.arabicFamilyName || "",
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
            MsgRqHdr: API._GenerateAPIHeader({functionID: "79010500", WalletNum: walletNum})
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


