// @flow

import type {APIHeaderType} from '../util/types';
import TransfersMapping from './transfers.mapping';
import type {
    TransactionDetailsReqType,
    TransactionHistoryReqType, WalletToBankReqType, WalletToBankValidateReqType,
    WalletToMerchantExecutionReqType,
    WalletToMerchantValidationReqType,
    WalletToMobileExecutionReqType,
    WalletToMobileValidationReqType,
    WalletToWalletValidationReqType,
} from './transfers.types';
import type {APIConstantsInterface} from './_constants.types';


class Transfers extends TransfersMapping {

    CallAPI: any;
    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants: any): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }

    async walletToWalletValidation(req: WalletToWalletValidationReqType): any {
        const FUNCTION_URL = `v1/transfers/wallet-to-wallet/validate`;

        const requestData = this.walletToWalletValidationReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.walletToWalletValidationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async walletToWalletExecution(req: any): any {
        const FUNCTION_URL = `v1/transfers/wallet-to-wallet/execute`;

        const requestData = this.walletToWalletExecutionReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.walletToWalletExecutionRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async walletToMerchantValidation(req: WalletToMerchantValidationReqType): any {
        const FUNCTION_URL = `v1/payments/wallet-to-merchant/validate`;

        const requestData = this.walletToMerchantValidationReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.walletToMerchantValidationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async walletToMerchantExecution(req: WalletToMerchantExecutionReqType): any {
        const FUNCTION_URL = `v1/payments/wallet-to-merchant/execute`;

        const requestData = this.walletToMerchantExecutionReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.walletToMerchantExecutionRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async walletToMobileValidation(req: WalletToMobileValidationReqType): any {
        const FUNCTION_URL = `v1/transfers/wallet-to-mobile/validate`;
        const requestData = this.walletToMobileValidationReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.walletToMobileValidationRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async walletToMobileExecution(req: WalletToMobileExecutionReqType): any {
        const FUNCTION_URL = `v1/transfers/wallet-to-mobile/execute`;

        const requestData = this.walletToMobileExecutionReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.walletToMobileExecutionRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async transactionHistory(req: TransactionHistoryReqType): any {
        const FUNCTION_URL = `v1/consumers/wallets/${req.walletNum}/transactions`;
        const requestData = this.transactionHistoryReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.transactionHistoryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async moneyGift(req: TransactionHistoryReqType): any {
        const FUNCTION_URL = `v1/transfers/money-gift/initiate`;
        const requestData = this.moneyGiftReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.moneyGiftRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async transactionDetails(req: TransactionDetailsReqType): any {
        const FUNCTION_URL = `v1/consumers/wallets/${req.walletNumber}/transactions/${req.trxRefNum}`;
        const requestData = this.transactionDetailsReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.transactionDetailsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async walletToBankValidation(req: WalletToBankValidateReqType): any {
        const FUNCTION_URL = `v1/cashouts/consumers/iban/validate`;

        const requestData = this.walletToBankValidateReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.walletToBankValidateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async walletToBankExecute(req: WalletToBankValidateReqType): any {
        const FUNCTION_URL = `v1/cashouts/consumers/iban/execute`;

        const requestData = this.walletToBankExecuteReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.walletToBankExecuteRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}

export default Transfers;
