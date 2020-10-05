// @flow
import axios from 'axios';
import API from './index';
import {GENERAL_ISSUE_CUSTOM, INTERNET_CONNECTION_FAILED} from "./_errorCodes";


export type Login_API_Type = {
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
export const Login_API = async (mobile: string, password: string) => {
    const FUNCTION_URL = '/APWalletAuthent';
    const HashedPass = await API._HashPassword(password);

    const requestData = {
        APWalletAuthentRq: {
            Body: {
                UsrCredentials: {LoginName: mobile, LoginPswd: password}
            },
            MsgRqHdr: API._GenerateAPIHeader({functionID: '79000100'})
        }
    };

    const request = axios.post(`${API.API_URL_AUTH_SIT}${FUNCTION_URL}`, requestData);

    return request.then(({data: {APWalletAuthentRs}, headers: {authorization}}) => {
        const validationResult = API._ValidateResponse(APWalletAuthentRs);
        if (validationResult !== null) return Promise.reject(validationResult);
        const responseData = {
            authToken: authorization,
            walletNumber: APWalletAuthentRs.Body.WalletDtls.WalletNum,
            walletType: APWalletAuthentRs.Body.WalletDtls.WalletType,
            iban: APWalletAuthentRs.Body.WalletDtls.VIBAN,
            firstName: APWalletAuthentRs.Body.WalletDtls.UsrNameDtls.FirstName,
            fatherName: APWalletAuthentRs.Body.WalletDtls.UsrNameDtls.FatherName,
            grandFatherName: APWalletAuthentRs.Body.WalletDtls.UsrNameDtls.GrandFatherName,
            nickname: APWalletAuthentRs.Body.WalletDtls.UsrNameDtls.NickName,
            familyName: APWalletAuthentRs.Body.WalletDtls.UsrNameDtls.FamilyName,
            fullName: APWalletAuthentRs.Body.WalletDtls.UsrNameDtls.FullName,
            profImage: APWalletAuthentRs.Body.WalletDtls.ProfImage,
            poiInfo: APWalletAuthentRs.Body.WalletDtls.POIInfo,
            balance: APWalletAuthentRs.Body.WalletDtls.CurrBal
        };
        return Promise.resolve<Login_API_Type>(responseData);
    }, (e) => {
        console.log(e);
        if (e.response && e.response.status === 500) {
            return Promise.reject(INTERNET_CONNECTION_FAILED)
        } else {
            return Promise.reject(GENERAL_ISSUE_CUSTOM);
        }
    })
};

/**
 * Generate OTP Code
 * @param mobileNumber
 * @param walletNum
 * @returns {Promise<R>}
 * @constructor
 */
export const GenerateOTP = (mobileNumber, walletNum) => {
    return new Promise(async (resolve, reject) => {
        const FUNCTION_URL = '/APOTPMng';
        try {
            const requestData = {
                APOTPMngRq: {
                    Body: {
                        MobileNum: mobileNumber,
                        EventCode: '591',
                        WalletNum: walletNum
                    },
                    MsgRqHdr: API._GenerateAPIHeader({functionID: '80010800', WalletNum: walletNum})
                }
            };
            const {data} = await axios.post(`${API.OTP_API_URL_SIT}${FUNCTION_URL}`, requestData);
            console.log(data);
            const validationResult = API._ValidateResponse(data.APOTPMngRs);
            if (validationResult !== null) return Promise.reject(validationResult);
            resolve(data.APOTPMngRs);
        } catch (e) {
            console.log(e);
            if (e.response && e.response.status === 500) {
                return reject(INTERNET_CONNECTION_FAILED)
            } else {
                return reject(GENERAL_ISSUE_CUSTOM);
            }
        }

    })
};

/**
 * Validate customer entered OTP
 * @param mobileNumber
 * @param walletNum
 * @param otp
 * @param otpRef
 * @returns {Promise<R>}
 * @constructor
 */
export const ValidateOTP = (mobileNumber: string, walletNum: string, otp: string, otpRef: any): Promise<any> => {
    return new Promise(async (resolve, reject) => {
        const FUNCTION_URL = '/APOTPMng';
        try {
            const requestData = {
                APOTPMngRq: {
                    Body: {
                        MobileNum: mobileNumber,
                        WalletNum: walletNum,
                        OTPInfo: {
                            OTP: otp,
                            OTPRef: otpRef
                        }
                    },
                    MsgRqHdr: API._GenerateAPIHeader({functionID: '80010900', WalletNum: walletNum})
                }
            };
            const {data} = await axios.post(`${API.OTP_API_URL_SIT}${FUNCTION_URL}`, requestData);
            const validationResult = API._ValidateResponse(data.APOTPMngRs);
            if (validationResult !== null) return reject(validationResult);
            resolve();
        } catch (e) {
            if (e.response && e.response.status === 500) {
                return reject(INTERNET_CONNECTION_FAILED)
            } else {
                return reject(GENERAL_ISSUE_CUSTOM);
            }
        }

    })
};
