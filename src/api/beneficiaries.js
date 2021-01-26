// @flow

import ConsumerMngMapping from './consumerMng.mapping';
import type {APIHeaderType} from '../util/types';
import type {
    GetConsumerDetailsReqType,
    GetConsumerProfileDisplayDetailsReqType, GetWalletConsumedLimitReqType,
    UpdateProfileDetailsReqType,
} from './consumerMng.types';
import type {APIConstantsInterface} from './_constants.types';
import type {GetBeneficiariesReqType} from './beneficiaries.types';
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
        const FUNCTION_URL = `v1/beneficiaries`;

        const requestData = this.getBeneficiariesReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getBeneficiariesRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

}

export default Beneficiaries;
