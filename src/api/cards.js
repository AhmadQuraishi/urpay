
import CardsMapping from './consumerMng.mapping';
import type {APIHeaderType} from '../util/types';
import type {
    GetCardsDetailsResType
} from './cards.types';
import type {APIConstantsInterface} from './_constants.types';


class Cards extends CardsMapping {

    CallAPI: any;
    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }

    async getCardsDetailsRes(req: GetCardsDetailsResType): any {
        const FUNCTION_URL = `v1/cards/${req.cardId}`;

        const requestData = {};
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





}

export default Cards;
