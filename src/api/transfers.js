// @flow

import type {APIHeaderType} from "../util/types";
import type {InitiateCardTopUpReqType} from "./payments.types";
import TransfersMapping from "./transfers.mapping";
import type {
    WalletToMerchantExecutionReqType,
    WalletToMerchantValidationReqType, WalletToMobileExecutionReqType, WalletToMobileValidationReqType,
    WalletToWalletValidationReqType
} from "./transfers.types";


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

    async walletToWalletExecution(req: any): any {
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


    async walletToMerchantValidation(req: WalletToMerchantValidationReqType): any {
        const FUNCTION_URL = `v1/payments/wallet-to-merchant/validate`;

        const requestData = this.walletToMerchantValidationReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.walletToMerchantValidationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async walletToMerchantExecution(req: WalletToMerchantExecutionReqType): any {
        const FUNCTION_URL = `v1/payments/wallet-to-merchant/execute`;

        const requestData = this.walletToMerchantExecutionReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.walletToMerchantExecutionRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async walletToMobileValidation(req: WalletToMobileValidationReqType): any {
        const FUNCTION_URL = `v1/payments/wallet-to-mobile/validate`;

        const requestData = this.walletToMobileValidationReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.walletToMobileValidationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async walletToMobileExecution(req: WalletToMobileExecutionReqType): any {
        const FUNCTION_URL = `v1/payments/wallet-to-mobile/execute`;

        const requestData = this.walletToMobileExecutionReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.walletToMobileExecutionRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}

export default Transfers
