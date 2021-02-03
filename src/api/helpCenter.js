import HelpCenterMapping from "./helpCenter.mapping";
import type {APIHeaderType} from '../util/types';
import type {APIConstantsInterface} from './_constants.types';
import type {getMostViewedReqType} from './helpCenter.types'



class HelpCenter extends HelpCenterMapping {

    CONSTANTS: APIConstantsInterface;

    constructor(validationFunction: any, callAPI: any, Constants): any {
        super(validationFunction);
        this.CallAPI = callAPI;
        this.CONSTANTS = Constants;
    }


    async getMostViewed(params): Promise<*> {
        const FUNCTION_URL = `short-texts/normalFinder`;
        const requestData = {}
        const msgRqHdr: * = {}
        try {
            const response = await this.CallAPI('get',{
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.STRAPI,
            },requestData, msgRqHdr,params,{headers:msgRqHdr});
            return Promise.resolve(this.getMostViewedRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getCategories(): Promise<*> {
        const FUNCTION_URL = `short-texts/searchFinder`;
        const requestData = {
            searchable:undefined,
            model:'category',
        }
        const msgRqHdr: * = {}
        try {
            const response = await this.CallAPI('get',{
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.STRAPI,
            }, {}, msgRqHdr,requestData,{headers:msgRqHdr});
            return Promise.resolve(this.getCategoryRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }

    async getFAQbyCategories(req): Promise<*> {
        const FUNCTION_URL = req===''?`short-texts/normalFinder`:`contents`;
        const requestData = {
            feild:req === ''?'answer':undefined,
            contentType:'QS',
            category:req === ''?undefined:req
        }
        const msgRqHdr: * = {}
        try {
            const response = await this.CallAPI('get',{
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.STRAPI,
            },{}, msgRqHdr, requestData,{headers:msgRqHdr});
            return Promise.resolve(this.getFAQbyCategoriesRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }
    async getSearch(req): Promise<*> {
        const FUNCTION_URL = `short-texts/searchFinder`;
        const requestData = {
            searchable:req,
        }
        const msgRqHdr: * = {}
        try {
            const response = await this.CallAPI('get',{
                url: FUNCTION_URL,
                type: this.CONSTANTS.API_URL_TYPES.STRAPI,
            },{}, msgRqHdr,requestData,{headers:msgRqHdr});
            return Promise.resolve(this.getSearchRes(response));
        } catch (e) {
            return Promise.reject(e);
        }
    }
}
export default HelpCenter


