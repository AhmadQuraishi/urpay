
import CardsMapping from './consumerMng.mapping';
import type {APIHeaderType} from '../util/types';
import type {
    GetCardsDetailsReqType,
     GetCardsListInquiryReqType,
    GetCardFeeReqType,
    GetCardEmbossingInfoReqType,
    CardManageReqType
} from './cards.types';
import type {APIConstantsInterface} from './_constants.types';
import type {MoneyRequestCreateReqType} from "./moneyRequest.types";


class Cards extends CardsMapping {

    CallAPI: any;
    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }



    async getCardsDetails(req: GetCardsDetailsReqType): any {
        const FUNCTION_URL = `v1/cards/${req.cardId}`;

        const requestData = this.getCardsDetailsReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getCardsDetailsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


 async getCardsListInquiry(req:GetCardsListInquiryReqType ): any {
        const FUNCTION_URL = `/v1/cards/list`;

        const requestData = this.getCardsListInquiryReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getCardsListInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }



    async getCardFee(req:GetCardFeeReqType ): any {
        const FUNCTION_URL = `/v1/cards/fees`;

        const requestData = this.getCardFeeReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getCardFeeRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }
    async getCardsEmbossingInfo(req:GetCardEmbossingInfoReqType ): any {
        const FUNCTION_URL = `/v1/cards/embossing-information`;

        const requestData = this.getCardsEmbossingInfosReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getCardsEmbossingInfosRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async cardManag(req: CardManageReqType): any {
        const FUNCTION_URL = `v1/cards/manage`;

        const requestData = this.cardManageReq(req);
        const msgRqHdr: APIHeaderType = {};

        console.log('---->',requestData);
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.cardManageRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}

export default Cards;
