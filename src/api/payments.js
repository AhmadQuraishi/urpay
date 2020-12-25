// @flow

import type {APIHeaderType} from "../util/types";
import PaymentsMapping from "./payments.mapping";
import type {InitiateCardTopUpReqType, ValidateCardTopUpReqType} from "./payments.types";


class Payments extends PaymentsMapping {

    CallAPI: any;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }

    async initiateCardTopUp(req: InitiateCardTopUpReqType): any {
        const FUNCTION_URL = `v1/wallets/${req.walletNum}/cards/top-up/initiate`;

        const requestData = this.initiateCardTopUpReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.initiateCardTopUpRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async validateCardTopUp(req: ValidateCardTopUpReqType): any {
        const FUNCTION_URL = `v1/wallets/${req.walletNum}/cards/top-up/validate`;

        const requestData = this.validateCardTopUpReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.validateCardTopUpRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async confirmCardTopUp(req: ValidateCardTopUpReqType): any {
        const FUNCTION_URL = `v1/wallets/${req.walletNum}/cards/top-up/confirm`;

        const requestData = this.confirmCardTopUpReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.confirmCardTopUpRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}

export default Payments
