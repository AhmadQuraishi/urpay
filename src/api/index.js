// @flow

import axios from 'axios';
import {Platform} from 'react-native';
import uuid from 'react-native-uuid';
import {getUniqueId, getVersion} from 'react-native-device-info';
import Constants from './_constants';
import Authentication from './authentication';
import Payments from './payments';
import _APIErrorCodes from './_APIErrorCodes';
import type {IndexInterface} from './index.types';
import type {APIHeaderType, APIResponseHeaderType} from '../util/types';
import ConsumerMng from './consumerMng';
import Transfers from './transfers';
import WalletManage from './walletMng';
import Notification from './notifications';
import {Util} from '../util';
import MoneyRequest from './moneyRequest';
import HelpCenter from './helpCenter';
import General from './general';
import Beneficiaries from './beneficiaries';
import Cards from './cards';
import Moneygram from './moneygram';


class API extends _APIErrorCodes {

    CONSTANTS = Constants;

    headerData: APIHeaderType = {};

    /**
     * Used to generate API header
     * @param data
     * @returns {{"X-Session-Language": ("EN"|"AR"|string), "X-Client-Id": string, "X-Longitude": (number|string), "X-Security-Token ": (string|string), "X-Session-Id": string, "X-Device-Token": (string|string), "X-Content-Type": string, "X-Request-Id": string, "X-Device-Platform": ("Android"|"IOS"|string), "X-App-Version": (number|string), "X-Latitude": (number|string), "X-Client-Secret ": string}}
     */
    generateAPIHeader(data: APIHeaderType) {
        const newHeader = {
            'X-Content-Type': 'application/json;charset=UTF-8',
            'X-Request-Id': uuid.v1(),
            'X-Session-Id': this.headerData.sessionId,
            'X-Device-Token': data.deviceToken || this.headerData.deviceToken,
            'X-Device-Id': getUniqueId(),
            'X-Device-Name': deviceName?.replace(/[^a-zA-Z ]/g, '') || 'Device Name',//take it from global. set in App.js
            'X-Session-Language': data.lang || this.headerData.lang || 'EN',
            'X-Device-Platform': Platform.OS === 'ios' ? 'IOS' : 'Android',
            'X-App-Version': getVersion(),
            'X-Latitude': data.lat || this.headerData.lat || '45',
            'X-Longitude': data.long || this.headerData.long || '456',
            'X-Client-Id': '1278490422',
            'X-Client-Secret': '64',
            'X-Security-Token': data.securityToken || this.headerData.securityToken || undefined,
            'X-Refresh-Security-Token': data.refreshSecurityToken || this.headerData.refreshSecurityToken,
            'X-OTP-Token': data.otpToken || this.headerData.otpToken,
            'X-Principle-Id': data.principleId || this.headerData.principleId,
            'X-Principle-Type': data.principleType || this.headerData.principleType,
            'X-List-VPAN-Token': data.cardsToken || this.headerData.cardsToken,
            'X-Encryption-Key': data.cardEncryption || this.headerData.cardEncryption,
            'X-Payload-Signature': this.headerData.moneygramSignature,
        };
        //update previous header if there is any update
        this.headerData = {...this.headerData, data};
        // for (const hed in this.headerData) {
        //     if (this.headerData[hed] === undefined) {
        //         delete this.headerData[hed];
        //     }
        // }
        for (const hed in newHeader) {
            if (newHeader[hed] === undefined) {
                delete newHeader[hed];
            }
        }
        console.log('-----> HEADER: \n', JSON.stringify(newHeader));
        return (newHeader);
    };

    setHeaderData(data: APIHeaderType) {
        this.headerData = {...this.headerData, ...data};
    }

    /**
     * clear header data. using when forgot device
     */
    clearHeaderData() {
        this.headerData = {};
    }

    /**
     * used to extract values from the response header. so we can pass it back to the body
     * @param header
     * @returns {{}|{securityToken: *, otpToken: *, forceUpdate: *, sessionId: *, deviceToken: *}}
     */
    getValuesFromHeader(header: any): APIResponseHeaderType {
        if (header) {
            return ({
                deviceToken: header['X-Device-Token'.toLowerCase()],
                refreshDeviceToken: header['X-Refresh-Device-Token'.toLowerCase()],
                forceUpdate: header['X-App-Enforce-Update'.toLowerCase()] === 'Y',
                otpToken: header['X-OTP-Token'.toLowerCase()],
                securityToken: header['X-Security-Token'.toLowerCase()],
                refreshSecurityToken: header['X-Refresh-Security-Token'.toLowerCase()],
                sessionId: header['X-Session-Id'.toLowerCase()],
                principleId: header['X-Principle-Id'.toLowerCase()],
                principleType: header['X-Principle-Type'.toLowerCase()],
                cardsToken: header['x-list-vpan-token'.toLowerCase()],
                cardEncryption: header['X-Encryption-Key'.toLowerCase()],
                moneygramSignature: header['X-Payload-Signature'.toLowerCase()],
            });
        } else {
            return ({});
        }
    }


    async callAPI(type: 'post' | 'put' | 'get' | 'delete', apiURL: { url: string, type: string }, body: any = {}, header: APIHeaderType = {}, params: any = {}, config: any = {}) {
        let request;


        const URL = (() => {
            if (!apiURL.type) {
                return {base: this.CONSTANTS.API_URLS.WALLET_CORE_API, path: apiURL};
            }
            switch (apiURL.type) {
                case Constants.API_URL_TYPES.CONSUMER:
                    return {base: this.CONSTANTS.API_URLS.WALLET_CORE_API, path: apiURL.url};
                case Constants.API_URL_TYPES.OTP:
                    return {base: this.CONSTANTS.API_URLS.WALLET_CORE_API, path: apiURL.url};
                case Constants.API_URL_TYPES.AUTH:
                    return {base: this.CONSTANTS.API_URLS.WALLET_CORE_API, path: apiURL.url};
                case Constants.API_URL_TYPES.WALLET:
                    return {base: this.CONSTANTS.API_URLS.WALLET_CORE_API, path: apiURL.url};
                case Constants.API_URL_TYPES.NOTIFICATIONS:
                    return {base: this.CONSTANTS.API_URLS.WALLET_CORE_API, path: apiURL.url};
                case Constants.API_URL_TYPES.TRANSFERS:
                    return {base: this.CONSTANTS.API_URLS.WALLET_CORE_API, path: apiURL.url};
                case Constants.API_URL_TYPES.TOP_UP:
                    return {base: this.CONSTANTS.API_URLS.WALLET_TOPUP_API, path: apiURL.url};
                case Constants.API_URL_TYPES.STRAPI:
                    return {base: this.CONSTANTS.API_URLS.STRAPI_API, path: apiURL.url};
                case Constants.API_URL_TYPES.GENERAL:
                    return {base: this.CONSTANTS.API_URLS.WALLET_CORE_API, path: apiURL.url};
                case 'SOUP':
                    return {base: 'http://localhost:8080', path: apiURL.url};
                default:
                    return this.CONSTANTS.API_URLS.WALLET_CORE_API;
            }
        })();

        //check if any of the mapping functions are async function
        if (typeof params?.then === 'function') {
            params = await params;
        }
        if (typeof body?.then === 'function') {
            body = await body;
        }

        switch (type) {
            case 'post':
                request = axios.post(`${URL.base}/${URL.path}`, body,
                    {
                        headers: this.generateAPIHeader(header),
                        params: {...params},
                        ...config,
                    },
                );
                break;
            case 'put':
                request = axios.put(`${URL.base}/${URL.path}`, body,
                    {
                        headers: this.generateAPIHeader(header),
                        params: {...params},
                        ...config,
                    },
                );
                break;
            case 'delete':
                request = axios.delete(`${URL.base}/${URL.path}`,
                    {
                        headers: this.generateAPIHeader(header),
                        params: {...params},
                        data: body,
                        ...config,
                    },
                );
                break;
            case 'get':
                request = axios.get(`${URL.base}/${URL.path}`,
                    {
                        headers: this.generateAPIHeader(header),
                        params: {...params},
                        ...config,
                    },
                );
                break;
        }
        return new Promise<{}>((resolve, reject) => {
            request.then((response) => {
                if (!response || !response.data) {
                    reject({
                        withError: true,
                        errorCode: 'API Connection Issue',
                    });
                    return;
                }
                response.data.http_header = this.getValuesFromHeader(response.headers);
                console.log('---- DATA ----\n', response.data);
                resolve(response.data);
            }, (e) => {
                reject(this.getErrorCodeFromCatch(e));
            });
        });
    };


    API_Calls = {
        Authentication: new Authentication(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
        ConsumerMng: new ConsumerMng(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
        Payments: new Payments(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
        Transfers: new Transfers(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
        WalletManage: new WalletManage(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
        Notifications: new Notification(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
        MoneyRequest: new MoneyRequest(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
        HelpCenter: new HelpCenter(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
        Beneficiaries: new Beneficiaries(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
        General: new General(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
        Cards: new Cards(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
        MoneyGram: new Moneygram(this.validateResponse, this.callAPI.bind(this), this.CONSTANTS),
    };
}

const AP: IndexInterface = new API();
module.exports = AP;
