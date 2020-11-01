// @flow
import axios from 'axios';
import API from './index';
import {GENERAL_ISSUE_CUSTOM, INTERNET_CONNECTION_FAILED} from "./_APIErrorCodes";
import {Util} from "../util";
import AuthenticationMapping from "./authentication.mapping";
import {call} from "react-native-reanimated";
import type {APIHeaderType} from "../util/types";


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


class Authentication extends AuthenticationMapping {

    CallAPI;

    constructor(validationFunction, callAPI) {
        super(validationFunction);
        this.CallAPI = callAPI;
    }

    async login(mobile: string, password: string) {
        const FUNCTION_URL = 'APWalletAuthent';
        const apiReqObjectContainer = 'APWalletAuthentRq';
        const apiResObjectContainer = 'APWalletAuthentRs';
        const functionCode = '79000100';

        const requestData = this.loginMappingReq({mobile, password});
        const msgRqHdr: APIHeaderType = {functionID: functionCode}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, apiReqObjectContainer, requestData, msgRqHdr);
            return Promise.resolve(this.loginMappingRes(response, apiResObjectContainer));
        } catch (e) {
            return Promise.reject(e);
        }

    }


    async generateOTP(mobileNum: string, walletNum: string) {
        const FUNCTION_URL = 'APOTPMng';
        const apiReqObjectContainer = 'APOTPMngRq';
        const apiResObjectContainer = 'APOTPMngRs';
        const functionCode = '80010800';

        const requestData = this.OTPMappingReq({mobile, walletNum});
        const msgRqHdr: APIHeaderType = {functionID: functionCode, WalletNum: walletNum}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, apiReqObjectContainer, requestData, msgRqHdr);
            return Promise.resolve(this.loginMappingRes(response, apiResObjectContainer));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async validateOTP(mobile:string, walletNum:string, otp:string, otpRef:string){
        const FUNCTION_URL = 'APOTPMng';
        const apiReqObjectContainer = 'APOTPMngRq';
        const apiResObjectContainer = 'APOTPMngRs';
        const functionCode = '80010900';

        const requestData = this.validateOTPMappingReq({mobile, walletNum});
        const msgRqHdr: APIHeaderType = {functionID: functionCode, WalletNum: walletNum}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, apiReqObjectContainer, requestData, msgRqHdr);
            return Promise.resolve(this.validateOTPMappingRes(response, apiResObjectContainer));
        } catch (e) {
            return Promise.reject(e);
        }
    }
}

export default Authentication

