// @flow

import ConsumerMngMapping from './consumerMng.mapping';
import type {APIHeaderType} from '../util/types';
import type {
    GetConsumerDetailsReqType,
    GetConsumerProfileDisplayDetailsReqType, GetWalletConsumedLimitReqType,
    UpdateProfileDetailsReqType,
} from './consumerMng.types';
import type {APIConstantsInterface} from './_constants.types';
import type {
    CreateBeneficiaryReqType,
    DeleteBeneficiaryReqType,
    GetBeneficiariesReqType, GetBeneficiaryDetailsReqType,
    ValidateBeneficiaryReqType,
} from './beneficiaries.types';
import BeneficiariesMapping from './beneficiaries.mapping';


class Beneficiaries extends BeneficiariesMapping {

    CallAPI: any;
    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }

    async getBeneficiaries(req: GetBeneficiariesReqType): any {
        const FUNCTION_URL = `v1/beneficiaries/list`;

        const requestData = this.getBeneficiariesReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getBeneficiariesRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async createBeneficiary(req: CreateBeneficiaryReqType): any {
        const FUNCTION_URL = `v1/beneficiaries/create`;

        const requestData = this.createBeneficiaryReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.createBeneficiaryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async deleteBeneficiary(req: DeleteBeneficiaryReqType): any {
        const FUNCTION_URL = `v1/beneficiaries/delete`;

        const requestData = this.deleteBeneficiaryReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('delete', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.deleteBeneficiaryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async validateBeneficiary(req: ValidateBeneficiaryReqType): any {
        const FUNCTION_URL = `v1/beneficiaries/validate`;

        const requestData = this.validateBeneficiaryReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.validateBeneficiaryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async getBeneficiaryDetails(req: GetBeneficiaryDetailsReqType): any {
        const FUNCTION_URL = `v1/beneficiaries/${req.beneficiaryId}`;

        const requestData = this.getBeneficiaryDetailsReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, {}, msgRqHdr,requestData);
            return Promise.resolve(this.getBeneficiaryDetailsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}

export default Beneficiaries;
