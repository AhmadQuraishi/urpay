import CardsMapping from './cards.mapping';
import type {APIConstantsInterface} from './_constants.types';
import type {
    GetMoneyGramBeneficiaryDynamicFieldsReqType,
    ValidateMoneyGramTransferReqType,
    GetMoneyGramLookupReqType,
    ExecuteMoneygramReqType,
    GetMoneyGramDetailsReqType,
    CancelMoneygramReqType,
    AmendMoneygramReqType,
} from './moneygram.types';
import type {APIHeaderType} from '../util/types';
import MoneyGramMapping from './moneygram.mapping';

class Moneygram extends MoneyGramMapping {

    CallAPI: any;
    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }

    async getMoneyGramBeneficiaryDynamicFields(req: GetMoneyGramBeneficiaryDynamicFieldsReqType): any {
        const FUNCTION_URL = `v1/beneficiaries/moneygram/fields`;
        const requestData = this.getMoneyGramBeneficiaryDynamicFieldsReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.WALLET,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getMoneyGramBeneficiaryDynamicFieldsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getMoneyGramLookup(req: GetMoneyGramLookupReqType): any {
        const FUNCTION_URL = `v1/moneygram/lookup`;
        const requestData = this.getMoneyGramLookupReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.WALLET,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getMoneyGramLookupRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async validateMoneyGramTransfer(req: ValidateMoneyGramTransferReqType): any {
        const FUNCTION_URL = `v1/transfers/moneygram/validate`;
        const requestData = this.validateMoneyGramTransferReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.WALLET,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.validateMoneyGramTransferRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async executeMoneyGramTransfer(req: ExecuteMoneygramReqType): any {
        const FUNCTION_URL = `v1/transfers/moneygram/execute`;
        const requestData = this.executeMoneyGramReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.WALLET,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.executeMoneyGramRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getMoneygramDetails(req: GetMoneyGramDetailsReqType): any {
        const FUNCTION_URL = `v1/consumers/wallets/${req.walletNum}/moneygram/transactions/${req.txnRefNum}`;

        const requestData = this.getMoneygramDetailsReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.WALLET,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getMoneygramDetailsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async canelMoneygram(req: CancelMoneygramReqType): any {
        const FUNCTION_URL = `v1/transfers/moneygram/reverse`;

        const requestData = this.cancelMoneygramReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.WALLET,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.cancelMoneygramRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async amendMoneygram(req: AmendMoneygramReqType): any {
        const FUNCTION_URL = `v1/transfers/moneygram/amend`;

        const requestData = this.amendMoneygramReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.WALLET,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.amendMoneygramRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }
}

export default Moneygram;
