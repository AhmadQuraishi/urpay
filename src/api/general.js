// @flow
import HelpCenterMapping from "./helpCenter.mapping";
import type {APIHeaderType} from '../util/types';
import type {APIConstantsInterface} from './_constants.types';
import type {getMostViewedReqType} from './helpCenter.types'
import GeneralMapping from './general.mapping';


class General extends GeneralMapping {

    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }


    async getMostViewed(params:getMostViewedReqType): Promise<*> {
        const FUNCTION_URL = `short-texts/normalFinder?`;
        const requestData = {}
        const msgRqHdr: * = {}
        try {
            const response = await this.CallAPI('get',{
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.HELP_CENTER,
            },requestData, msgRqHdr,params);
            return Promise.resolve(this.getMostViewedRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }



}
export default General


