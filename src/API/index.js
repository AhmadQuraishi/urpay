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
            BuildVersion: "1.2",
            ClientDt: "2020-03-30T12:00:00",
            CustLangPref: "EN",
            DevInfo: {
                DevIP: '',
                DevId: '00000000-0000-0000-7199-b51e5b4ff8dd',
                DevOS: 'IOS',
                DevOSVersion: '12'
            },
            RqMode: "1",
            FuncId: data.functionID || '',
            RqUID: data.RqUID || `PAYC${new Date().getTime()}`,
            SCId: data.SCId || 'PAYC',
            UserId: data.UserId || '',
            WalletNum: data.WalletNum || ''
        });
    };

    validateResponse({MsgRsHdr: {Status: {StatusCode, StatusDesc}}}) {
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
                        [apiContainerTag]: {
                            Body: {...body},
                            MsgRqHdr: this.generateAPIHeader(...header)
                        }
                    },
                    {
                        params: {...param}, ...config
                    }
                );
                break;
            case 'put':
                request = axios.put(`${this.WALLET_CORE_API}/${apiURL}`,
                    {
                        Body: {...body},
                        MsgRqHdr: this.generateAPIHeader(...header)
                    },
                    {
                        params: {...param}, ...config
                    }
                );
                break;
            case 'get':
                request = axios.get(`${this.WALLET_CORE_API}/${apiURL}`,
                    {
                        params: {...param}, ...config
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
