// @flow

import axios from 'axios';
import uuid from 'react-native-uuid';
import {getUniqueId} from 'react-native-device-info';
import Authentication from "./authentication";
import Payments from "./payments";
import _APIErrorCodes from "./_APIErrorCodes";
import type {IndexInterface} from "./index.types";
import type {APIHeaderType, APIResponseHeaderType} from "../util/types";
import ConsumerMng from "./consumerMng";
import Transfers from "./transfers";
import WalletManage from "./walletMng";


class API extends _APIErrorCodes {
    WALLET_CORE_API = 'https://alrajhipay.ejada.com:14307';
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
            "X-Device-id": getUniqueId(),
            "X-Device-Name": deviceName,//take it from global. set in App.js
            "X-Session-Language": data.lang || "",
            "X-Device-Platform": data.devPlatform || "",
            "X-App-Version": data.appVersion || "",
            "X-Latitude": data.lat || "",
            "X-Longitude": data.long || "",
            "X-Client-Id": "1278490422",
            "X-Client-Secret ": '',
            "X-Security-Token ": data.jwt || "",
            "X-OTP-Token": data.otpToken
        });
    };

    /**
     * used to extract values from the response header. so we can pass it back to the body
     * @param header
     * @returns {{}|{securityToken: *, otpToken: *, forceUpdate: *, sessionId: *, deviceToken: *}}
     */
    getValuesFromHeader(header: any): APIResponseHeaderType {
        if (header) {
            return ({
                deviceToken: header['X-Device-Token'.toLowerCase()],
                forceUpdate: header['X-App-Enforce-Update'.toLowerCase()] === 'Y',
                otpToken: header['X-OTP-Token'.toLowerCase()],
                securityToken: header['X-Security-Token'.toLowerCase()],
                sessionId: header['X-Session-Id'.toLowerCase()]
            })
        } else {
            return ({})
        }
    }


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
                if(!response || !response.data){
                    reject({
                        withError: true,
                        errorCode: 'API Connection Issue',
                    })
                    return;
                }
                response.data.http_header = this.getValuesFromHeader(response.headers);
                resolve(response.data);
            }, (e) => {
                reject(this.getErrorCodeFromCatch(e));
            });
        });
    };


    API_Calls = {
        Authentication: new Authentication(this.validateResponse, this.callAPI.bind(this)),
        ConsumerMng: new ConsumerMng(this.validateResponse, this.callAPI.bind(this)),
        Payments: new Payments(this.validateResponse, this.callAPI.bind(this)),
        Transfers: new Transfers(this.validateResponse, this.callAPI.bind(this)),
        WalletManage: new WalletManage(this.validateResponse, this.callAPI.bind(this)),
    }
}

const AP: IndexInterface = new API();
module.exports = AP
