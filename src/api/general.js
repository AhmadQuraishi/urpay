// @flow
import HelpCenterMapping from "./helpCenter.mapping";
import type {APIHeaderType} from '../util/types';
import type {APIConstantsInterface} from './_constants.types';
import type {getMostViewedReqType} from './helpCenter.types'
import GeneralMapping from './general.mapping';
import type {ConsumerContactsFilterReqType} from './general.types';


class General extends GeneralMapping {

    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }


    async consumerContactsFilter(req:ConsumerContactsFilterReqType): Promise<> {
        const FUNCTION_URL = `v1/consumers/mobiles/filter`;
        const requestData = this.ConsumerContactsFilterReq(req);
        const msgRqHdr: * = {}
        try {
            const response = await this.CallAPI('post',{
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.GENERAL,
            },requestData, msgRqHdr);
            return Promise.resolve(this.ConsumerContactsFilterRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }



}
export default General


