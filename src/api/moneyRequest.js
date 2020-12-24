import moneyRequestMapping from "./moneyRequestMapping";
import type {ValidateCardTopUpReqType} from "./payments.types";
import type {APIHeaderType} from "../util/types";
import type {
    MoneyGiftFundTransferReqType,
    MoneyRequestUpdateReqType,
    MoneyRequestListInquiryReqType,
    MoneyRequestDetailsInquiryReqType,
    MoneyRequestValidateReqType, MoneyRequestCreateReqType
} from "./moneyRequest.types";

class moneyRequest extends moneyRequestMapping {

    CallAPI: any;

    constructor(validationFunction: any, callAPI: any): any {
        super(validationFunction);
        this.CallAPI = callAPI;
    }
    async moneyGiftFundTransfer(req: MoneyGiftFundTransferReqType): any {
        const FUNCTION_URL = `v1/wallets/${req.walletNum}/cards/top-up/confirm`;

        const requestData = this.moneyGiftFundTransferRes(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.moneyGiftFundTransferRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }
    async moneyRequestUpdate(req: MoneyRequestUpdateReqType): any {
        const FUNCTION_URL = `v1/wallets/${req.walletNum}/cards/top-up/confirm`;

        const requestData = this.moneyRequestUpdateReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.moneyRequestUpdateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async moneyRequestListInquiry(req: MoneyRequestListInquiryReqType): any {
        const FUNCTION_URL = `v1/wallets/${req.walletNum}/cards/top-up/confirm`;

        const requestData = this.moneyRequestListInquiryReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.moneyRequestListInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async moneyRequestDetailsInquiry(req: MoneyRequestDetailsInquiryReqType): any {
        const FUNCTION_URL = `v1/wallets/${req.walletNum}/cards/top-up/confirm`;

        const requestData = this.moneyRequestDetailsInquiryReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.moneyRequestDetailsInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async moneyRequestValidate(req: MoneyRequestValidateReqType): any {
        const FUNCTION_URL = `v1/wallets/${req.walletNum}/cards/top-up/confirm`;

        const requestData = this.moneyRequestValidateReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.moneyRequestValidateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async moneyRequestCreate(req: MoneyRequestCreateReqType): any {
        const FUNCTION_URL = `v1/wallets/${req.walletNum}/cards/top-up/confirm`;

        const requestData = this.moneyRequestCreateReq(req);
        const msgRqHdr: APIHeaderType = {}

        try {
            const response = await this.CallAPI('post', FUNCTION_URL, requestData, msgRqHdr);
            return Promise.resolve(this.moneyRequestCreateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }




}
export default moneyRequest