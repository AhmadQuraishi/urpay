// @flow

import type {APIHeaderType} from '../util/types';
import PaymentsMapping from './payments.mapping';
import type {
    ConfirmCardTopUpReqType,
    ExecuteApplePayReqType,
    InitiateCardTopUpReqType,
    LoyaltyPointTopupConfirmReqType,
    LoyaltyPointTopupInitiateReqType,
    LoyaltyPointTopupValidateReqType,
    ValidateCardTopUpReqType,
  DeleteSavedCardReqType,
  UpdateSavedCardReqType,
  CreateSavedCardReqType,
  GetConsumerSavedCardReqType
} from './payments.types';


class Payments extends PaymentsMapping {

    CallAPI: any;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }

    async initiateCardTopUp(req: InitiateCardTopUpReqType): any {
        const FUNCTION_URL = `v2/topups/card/initiate`;

        const requestData = this.initiateCardTopUpReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.initiateCardTopUpRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async validateCardTopUp(req: ValidateCardTopUpReqType): any {
        const FUNCTION_URL = `v1/topups/card/validate`;

        const requestData = this.validateCardTopUpReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.validateCardTopUpRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async confirmCardTopUp(req: ConfirmCardTopUpReqType): any {
        const FUNCTION_URL = `v1/topups/card/confirm`;

        const requestData = this.confirmCardTopUpReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.confirmCardTopUpRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async executeApplePay(req: ExecuteApplePayReqType): any {
        const FUNCTION_URL = `v1/topups/apple-pay/execute`;

        const requestData = this.executeApplePayReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.executeApplePayRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getConsumerSavedCard(req: GetConsumerSavedCardReqType): any {
        const FUNCTION_URL = `v1/topups/saved-cards`;

        const requestData = this.getConsumerSavedCardReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            },{}, requestData, msgRqHdr);
            return Promise.resolve(this.getConsumerSavedCardRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }
    async deleteSavedCard(req: DeleteSavedCardReqType): any {
        const FUNCTION_URL = `v1/topups/saved-cards/${req.savedCardId}`;

        const requestData = this.deleteSavedCardReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('delete', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.deleteSavedCardRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }
    async updateSavedCard(req: UpdateSavedCardReqType): any {
        const FUNCTION_URL = `v1/topups/saved-cards`;

        const requestData = this.updateSavedCardReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('put', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.updateSavedCardRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async createSavedCard(req: CreateSavedCardReqType): any {
        const FUNCTION_URL = `v1/topups/saved-cards`;

        const requestData = this.createSavedCardReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.createSavedCardRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async loyaltyPointTopupValidate(req: LoyaltyPointTopupValidateReqType): any {
        const FUNCTION_URL = `v1/topups/loyalty-points/validate`;

        const requestData = this.loyaltyPointTopupValidateReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.loyaltyPointTopupValidateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async loyaltyPointTopupInitiat(req: LoyaltyPointTopupInitiateReqType): any {
        const FUNCTION_URL = `v1/topups/loyalty-points/initiate`;
        const requestData = this.loyaltyPointTopupInitiateReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP
            }, requestData, msgRqHdr);
            return Promise.resolve(this.loyaltyPointTopupInitiateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async loyaltyPointTopupConfirm(req: LoyaltyPointTopupConfirmReqType): any {
        const FUNCTION_URL = `v1/topups/loyalty-points/confirm`;

        const requestData = this.loyaltyPointTopupConfirmReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.loyaltyPointTopupConfirmRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}

export default Payments;
