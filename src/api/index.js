// @flow

import axios from 'axios';
import uuid from 'react-native-uuid';
import {WalletManage} from "./walletMng";
import Authentication from "./authentication";
import _APIErrorCodes from "./_APIErrorCodes";
import type {APIHeaderType} from "./_types";


class API extends _APIErrorCodes {
    WALLET_CORE_API = 'http://localhost:8080';
    WALLET_CORE_AUTH_API = 'http://34.246.12.93:15001';
    WALLET_COR_OTP_API = 'http://192.168.202.2:7000';
    AlRajhi_URL = 'https://gwt.alrajhibank.com.sa:9443/api-factory/dev';
    AlRajhi_PAYMENT_URL = 'https://securepayments.alrajhibank.com.sa/pg/payment/hosted.htm';

    /**
     * Used to generate API header
     * @param data
     * @returns {{"X-Session-Language": ("EN"|"AR"|string), "X-Client-Id": string, "X-Longitude": (number|string), "X-Security-Token ": (string|string), "X-Session-Id": string, "X-Device-Token": (string|string), "X-Content-Type": string, "X-Request-Id": string, "X-Device-Platform": ("Android"|"IOS"|string), "X-App-Version": (number|string), "X-Latitude": (number|string), "X-Client-Secret ": string}}
     */
    generateAPIHeader(data: APIHeaderType) {
        return ({
            "X-Content-Type": "application/json;charset=UTF-8",
            "X-Request-Id": uuid.v1(),
            "X-Session-Id": "",
            "X-Device-Token": data.deviceToken || "",
            "X-Session-Language": data.lang || "",
            "X-Device-Platform": data.devPlatform || "",
            "X-App-Version": data.appVersion || "",
            "X-Latitude": data.lat || "",
            "X-Longitude": data.long || "",
            "X-Client-Id": "",
            "X-Client-Secret ": '',
            "X-Security-Token ": data.jwt || "",
            "X-OTP-Token": data.otpToken
        });
    };


    async callAPI(type: 'post' | 'put' | 'get', apiURL: string, body: any = {}, header: APIHeaderType = {}, params: any = {}, config: any = {}) {
        let request;
        switch (type) {
            case 'post':
                request = axios.post(`${this.WALLET_CORE_API}/${apiURL}`, body,
                    {
                        headers: this.generateAPIHeader(header),
                        params: {...params},
                        ...config
                    }
                );
                break;
            case 'put':
                request = axios.put(`${this.WALLET_CORE_API}/${apiURL}`, body,
                    {
                        headers: this.generateAPIHeader(header),
                        params: {...params},
                        ...config
                    }
                );
                break;
            case 'get':
                request = axios.get(`${this.WALLET_CORE_API}/${apiURL}`,
                    {
                        headers: this.generateAPIHeader(header),
                        params: {...params},
                        ...config
                    }
                );
                break;
        }
        return new Promise<{}>((resolve, reject) => {
            request.then((response) => {
                resolve(response.data);
            }, (e) => {
                reject(this.getErrorCodeFromCatch(e));
            });
        });
    };


    API_Calls = {
        Authentication: new Authentication(this.validateResponse, this.callAPI.bind(this)),
    }
}

module.exports = new API();
