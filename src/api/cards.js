import CardsMapping from './cards.mapping';
import type {APIHeaderType} from '../util/types';
import type {
    GetCardsDetailsReqType,
    GetCardsListInquiryReqType,
    GetCardFeeReqType,
    GetCardEmbossingInfoReqType,
    CardManageReqType,
    CardCancelReqType,
    CardClaimManageReqType,
    CardClaimsInquiryReqType,
    CardPendingAuthorizationsInquiryReqType,
    CardPinManageReqType,
    CardRiskPreferencesInquiryReqType,
    CardFailoverManageReqType,
    CreditCardTransactionsInquiryReqType,
    CreditCardStatusUpdateInquiryReqType,
    ForexRateReqType,
    ValidateCardLoadReqType,
    ValidateCardUnLoadReqType,
    ExecuteCardUnLoadReqType,
    CardExchangeCurrencyReqType,
    CardIssuanceValidateReqType,
    CardAuthParamUpdateReqType, AddCardAccountCurrencyReqType, RemoveCardAccountCurrencyReqType,
} from './cards.types';
import type {APIConstantsInterface} from './_constants.types';
import type {MoneyRequestCreateReqType} from './moneyRequest.types';
import {CardIssuanceReqType} from './cards.types';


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
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, {}, msgRqHdr, requestData);
            console.log(response);
            return Promise.resolve(this.getCardsDetailsRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async getCardsListInquiry(req: GetCardsListInquiryReqType): any {
        const FUNCTION_URL = `v1/cards/list`;
        const requestData = this.getCardsListInquiryReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getCardsListInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async getCardFee(req: GetCardFeeReqType): any {
        const FUNCTION_URL = `v1/cards/fees`;

        const requestData = this.getCardFeeReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getCardFeeRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getCardsEmbossingInfo(req: GetCardEmbossingInfoReqType): any {
        const FUNCTION_URL = `v1/cards/embossing-information`;

        const requestData = this.getCardsEmbossingInfosReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getCardsEmbossingInfosRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async cardManage(req: CardManageReqType): any {
        const FUNCTION_URL = `v1/cards/manage`;

        const requestData = this.cardManageReq(req);
        const msgRqHdr: APIHeaderType = {};

        console.log('---->', requestData);
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.cardManageRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async cardCancel(req: CardCancelReqType): any {
        const FUNCTION_URL = `v1/cards/card-cancel`;

        const requestData = this.cardCancelReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.cardCancelRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async cardClaimManage(req: CardClaimManageReqType): any {
        const FUNCTION_URL = `v1/cards/claim/manage`;

        const requestData = this.cardClaimManageReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.cardClaimManageRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async cardClaimsInquiry(req: CardClaimsInquiryReqType): any {
        const FUNCTION_URL = `v1/cards/${req.cardId}/claims`;

        const requestData = this.cardClaimsInquiryReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.cardClaimsInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async cardPendingAuthorizationsInquiry(req: CardPendingAuthorizationsInquiryReqType): any {
        const FUNCTION_URL = `v1/cards/embossing-information`;

        const requestData = this.cardPendingAuthorizationsInquiryReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.cardPendingAuthorizationsInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


    async cardPinManage(req: CardPinManageReqType): any {
        const FUNCTION_URL = `v1/cards/pin/manage`;

        const requestData = this.cardPinManageReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.cardPinManageRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async cardRiskPreferencesInquiry(req: CardRiskPreferencesInquiryReqType): any {
        const FUNCTION_URL = `v1/cards/${req.cardId}/risk-preferences`;
        const requestData = this.cardRiskPreferencesInquiryReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, {}, msgRqHdr);
            return Promise.resolve(this.cardRiskPreferencesInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async cardRiskPreferencesManage(req: CardRiskPreferencesManageReqType): any {
        const FUNCTION_URL = `v1/cards/risk-preferences/manage`;
        const requestData = this.cardRiskPreferencesManageReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.cardRiskPreferencesManageRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async CardAuthParamUpdate(req: CardAuthParamUpdateReqType): any {
        const FUNCTION_URL = `v1/cards/authparam/update`;
        const requestData = this.CardAuthParamUpdateReq(req);
        const msgRqHdr: APIHeaderType = {};
        try {
            const response = await this.CallAPI('put', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.CardAuthParamUpdateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async cardFailoverManage(req: CardFailoverManageReqType): any {
        console.log("_____CARD SAVE")
        const FUNCTION_URL = `v1/cards/failover/manage`;
        const requestData = this.cardFailoverManageReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.cardFailoverManageRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async cardIssuance(req: CardIssuanceReqType): any {
        const FUNCTION_URL = `v1/cards/issue-card`;

        const requestData = this.cardIssuanceReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.cardIssuanceRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async cardIssuanceValidate(req: CardIssuanceValidateReqType): any {
        const FUNCTION_URL = `v1/cards/issuance/validate`;

        const requestData = this.cardIssuanceValidateReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.cardIssuanceValidateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async creditCardTransactionsInquiry(req: CreditCardTransactionsInquiryReqType): any {
        const FUNCTION_URL = `v1/cards/${req.cardId}/transactions`;

        const requestData = this.creditCardTransactionsInquiryReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, {}, msgRqHdr, requestData);
            console.log('____________');
            console.log(JSON.stringify(response));
            console.log('____________');

            return Promise.resolve(this.creditCardTransactionsInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async creditCardStatusUpdateInquiry(req: CreditCardStatusUpdateInquiryReqType): any {
        const FUNCTION_URL = `v1/cards/update-status`;

        const requestData = this.creditCardStatusUpdateInquiryReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('put', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.creditCardStatusUpdateInquiryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async forexRate(req: ForexRateReqType): any {
        const FUNCTION_URL = `v1/forex/rates`;

        const requestData = this.forexRateReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.forexRateRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async validateCardLoad(req: ValidateCardLoadReqType): any {
        const FUNCTION_URL = `v1/cards/load/validate`;

        const requestData = this.validateCardLoadReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.validateCardLoadRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async executeCardLoad(req: ValidateCardLoadReqType): any {
        const FUNCTION_URL = `v1/cards/load/execute`;

        const requestData = this.executeCardLoadReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.executeCardLoadRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async validateCardUnLoad(req: ValidateCardUnLoadReqType): any {
        const FUNCTION_URL = `v1/cards/unload/validate`;

        const requestData = this.validateCardUnLoadReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.validateCardUnLoadRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async executeCardUnLoad(req: ExecuteCardUnLoadReqType): any {
        const FUNCTION_URL = `v1/cards/unload/execute`;

        const requestData = this.executeCardUnLoadReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.executeCardUnLoadRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async cardExchangeCurrency(req: CardExchangeCurrencyReqType): any {
        const FUNCTION_URL = `v1/cards/currency-exchange`;

        const requestData = this.cardExchangeCurrencyReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.cardExchangeCurrencyRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async addCardAccountCurrency(req: AddCardAccountCurrencyReqType): any {
        const FUNCTION_URL = `v1/cards/accounts/currencies`;

        const requestData = this.addCardAccountCurrencyReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('post', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.addCardAccountCurrencyRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getCardAllowedCurrency(req: AddCardAccountCurrencyReqType): any {
        const FUNCTION_URL = `v1/cards/accounts/currencies`;

        const requestData = this.getCardAllowedCurrencyReqType(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('get', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, {}, msgRqHdr, requestData);
            return Promise.resolve(this.getCardAllowedCurrencyResType(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async removeCardAccountCurrency(req: RemoveCardAccountCurrencyReqType): any {
        const FUNCTION_URL = `v1/cards/accounts/currencies`;

        const requestData = this.removeCardAccountCurrencyReq(req);
        const msgRqHdr: APIHeaderType = {};

        try {
            const response = await this.CallAPI('delete', {
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
            }, requestData, msgRqHdr);
            return Promise.resolve(this.removeCardAccountCurrencyRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }


}

export default Cards;
