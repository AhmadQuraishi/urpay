// @flow

import ConsumerMngMapping from './consumerMng.mapping';
import type {APIHeaderType} from '../util/types';
import type {
    GetConsumerDetailsReqType,
    GetConsumerProfileDisplayDetailsReqType, GetWalletConsumedLimitReqType,
    UpdateProfileDetailsReqType,
} from './consumerMng.types';
import type {APIConstantsInterface} from './_constants.types';


class ConsumerMng extends ConsumerMngMapping {

    CallAPI: any;
    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }

    async getConsumerDetails(req: GetConsumerDetailsReqType): any {
        const FUNCTION_URL = `v1/consumers/${req.consumerId}`;

        const requestData = {};
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getConsumerDetailsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getConsumerProfileDisplayDetails(req: GetConsumerProfileDisplayDetailsReqType): any {
        const FUNCTION_URL = `v1/consumers/display-profile`;

        const requestData = this.getConsumerProfileDisplayDetailsReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getConsumerProfileDisplayDetailsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }

    }

    async updateProfileSettings(req: UpdateProfileDetailsReqType): any {
        const FUNCTION_URL = `v1/consumers/${req.consumerId}/profile`;

        const requestData = this.updateProfileDetailsReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('put', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.updateProfileDetailsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getWalletConsumedLimit(req: GetWalletConsumedLimitReqType): any {
        const FUNCTION_URL = `v1/wallets/${req.walletId}/limits`;

        const requestData = this.getWalletConsumedLimitReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            },{}, msgRqHdr, requestData);
            return Promise.resolve(this.getWalletConsumedLimitRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }
}

export default ConsumerMng;
