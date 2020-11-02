// @flow

import axios from 'axios';
import {CheckPaymentStatus, CreatePayment, GetWalletDts, TierManage, WalletManage} from "./walletMng";
import Authentication, {Login_API} from "./authentication";
import {CheckIfUserAvailable, GetNafathLink, GetPaymentLink, ProcessNafathLink} from "./alRajhi";
import _APIErrorCodes from "./_APIErrorCodes";
import type {APIHeaderType} from "../util/types";


class API extends _APIErrorCodes {
    WALLET_CORE_API = 'http://34.246.12.93:15002';
    WALLET_CORE_AUTH_API = 'http://34.246.12.93:15001';
    WALLET_COR_OTP_API = 'http://192.168.202.2:7000';
    AlRajhi_URL = 'https://gwt.alrajhibank.com.sa:9443/api-factory/dev';
    AlRajhi_PAYMENT_URL = 'https://securepayments.alrajhibank.com.sa/pg/payment/hosted.htm';

    generateAPIHeader(data: APIHeaderType) {
        return ({
            "X-Content-Type": "application/json;charset=UTF-8",
            "X-Request-Id": "",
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

    validateResponse({header: {status: {code, description}}}) {
        if (StatusCode.substring(0, 1) !== 'I') {
            return StatusCode
        } else {
            return null;
        }

    };

    async callAPI(type: 'post' | 'put' | 'get', apiURL: string, apiContainerTag: string, body: any = {}, header: APIHeaderType = {}, params: any = {}, config: any = {}) {
        let request;
        switch (type) {
            case 'post':
                request = axios.post(`${this.WALLET_CORE_API}/${apiURL}`,
                    {
                        [apiContainerTag]: body
                    },
                    {
                        headers: {...this.generateAPIHeader(...header)},
                        params: {...param},
                        ...config
                    }
                );
                break;
            case 'put':
                request = axios.put(`${this.WALLET_CORE_API}/${apiURL}`,
                    {
                        [apiContainerTag]: body
                    },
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
