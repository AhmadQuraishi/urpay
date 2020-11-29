// @flow

import AuthenticationMapping from "./authentication.mapping";
import ConsumerMngMapping from "./consumerMng.mapping";
import type {ConsumerOnBoardingReqType} from "./authentication.types";
import type {APIHeaderType} from "../util/types";
import type {GetConsumerDetailsReqType, GetConsumerProfileDisplayDetailsReqType} from "./consumerMng.types";


class ConsumerMng extends ConsumerMngMapping {

    CallAPI: any;

    constructor(validationFunction: any, callAPI: any): any {
        super(validationFunction);
        this.CallAPI = callAPI;
    }

    async getConsumerDetails(req: GetConsumerDetailsReqType): any {
        const FUNCTION_URL = `v1/consumers/${req.consumerId}`;

        const requestData = {};
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('get', FUNCTION_URL, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getConsumerDetailsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getConsumerProfileDisplayDetails(req: GetConsumerProfileDisplayDetailsReqType): any {
        const FUNCTION_URL = `v1/consumers/display-profile`;

        const requestData = this.getConsumerProfileDisplayDetailsReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('get', FUNCTION_URL, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getConsumerProfileDisplayDetailsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }

    }
}

export default ConsumerMng
