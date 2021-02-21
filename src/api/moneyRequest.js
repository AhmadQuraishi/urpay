// @flow
import MoneyRequestMapping from './moneyRequest.Mapping';
import type {ValidateCardTopUpReqType} from './payments.types';
import type {APIHeaderType} from '../util/types';
import type {
    MoneyGiftFundTransferReqType,
    MoneyRequestUpdateReqType,
    MoneyRequestListInquiryReqType,
    MoneyRequestDetailsInquiryReqType,
    MoneyRequestValidateReqType, MoneyRequestCreateReqType,
} from './moneyRequest.types';

class MoneyRequest extends MoneyRequestMapping {

    CallAPI: any;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }


    async moneyRequestUpdate(req: MoneyRequestUpdateReqType): any {
        const FUNCTION_URL = `v1/transfers/money-requests/${req.moneyRequestId}`;

        const requestData = this.moneyRequestUpdateReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('put', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.moneyRequestUpdateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async moneyRequestListInquiry(req: MoneyRequestListInquiryReqType): any {
        const FUNCTION_URL = `v1/transfers/money-requests`;

        const requestData = this.moneyRequestListInquiryReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.moneyRequestListInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async moneyRequestDetailsInquiry(req: MoneyRequestDetailsInquiryReqType): any {
        const FUNCTION_URL = `v1/transfers/money-requests/${req.moneyRequestId}`;

        const requestData = this.moneyRequestDetailsInquiryReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.moneyRequestDetailsInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async moneyRequestValidate(req: MoneyRequestValidateReqType): any {
        const FUNCTION_URL = `v1/transfers/money-requests/validate`;

        const requestData = this.moneyRequestValidateReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.moneyRequestValidateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async moneyRequestCreate(req: MoneyRequestCreateReqType): any {
        const FUNCTION_URL = `v1/transfers/money-requests`;

        const requestData = this.moneyRequestCreateReq(req);
        const msgRqHdr: APIHeaderType = {};

        console.log('---->', requestData);
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.moneyRequestCreateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async moneyRequestBulkCreate(req: MoneyRequestCreateReqType): any {
        const FUNCTION_URL = `v1/transfers/money-requests/bulk`;

        const requestData = this.moneyRequestBulkReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.moneyRequestBulkRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}

export default MoneyRequest;
