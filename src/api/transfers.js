// @flow

import type {APIHeaderType} from "../util/types";
import type {InitiateCardTopUpReqType} from "./payments.types";
import TransfersMapping from "./transfers.mapping";
import type {WalletToWalletValidationReqType} from "./transfers.types";


class Transfers extends TransfersMapping {

    CallAPI: any;

    constructor(validationFunction: any, callAPI: any): any {
        super(validationFunction);
        this.CallAPI = callAPI;
    }

    async walletToWalletValidation(req: WalletToWalletValidationReqType): any {
        const FUNCTION_URL = `v1/payments/wallet-to-wallet/validate`;

        const requestData = this.walletToWalletValidationReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.walletToWalletValidationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async walletToWalletExecution(res: any): any {
        const FUNCTION_URL = `v1/payments/wallet-to-wallet/execute`;

        const requestData = this.walletToWalletExecutionReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.walletToWalletExecutionRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}

export default Transfers
