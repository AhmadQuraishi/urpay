// @flow

import axios from 'axios';
import uuid from 'react-native-uuid';
import {WalletManage} from "./walletMng";
import Authentication from "./authentication";
import _APIErrorCodes from "./_APIErrorCodes";
import type {APIHeaderType} from "../util/types";


class API extends _APIErrorCodes {
    WALLET_CORE_API = 'http://34.246.12.93:15002';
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
            "X-Security-Token ": data.jwt || ""
        });
    };

    /**
     * check if the response start with 'I' which means it's a success response or not.
     * it will return null incase of success and return the status code in case of failed
     * @param code
     * @param description
     * @returns {null|*}
     */
    validateResponse({status: {code, description}}) {
        if (code.substring(0, 1) !== 'I') {
            return code
        } else {
            return null;
        }

    };

    async callAPI(type: 'post' | 'put' | 'get', apiURL: string, body: any = {}, header: APIHeaderType = {}, params: any = {}, config: any = {}) {
        let request;
        switch (type) {
            case 'post':
                request = axios.post(`${this.WALLET_CORE_API}/${apiURL}`, body,
                    {
                        headers: {...this.generateAPIHeader(...header)},
                        params: {...param},
                        ...config
                    }
                );
                break;
            case 'put':
                request = axios.put(`${this.WALLET_CORE_API}/${apiURL}`, body,
                    {
                        headers: {...this.generateAPIHeader(...header)},
                        params: {...param},
                        ...config
                    }
                );
                break;
            case 'get':
                request = axios.get(`${this.WALLET_CORE_API}/${apiURL}`,
                    {
                        headers: {...this.generateAPIHeader(...header)},
                        params: {...param},
                        ...config
                    }
                );
                break;
        }
        return new Promise<{}>((resolve, reject) => {
            request.then((response) => {
                resolve(response.data);
            }, (e) => {
                reject(e);
            });
        });
    };


    API_Calls = {
        Authentication: new Authentication(this.validateResponse, this.callAPI),
    }
}

module.exports = new API();
