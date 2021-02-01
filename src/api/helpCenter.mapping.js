import type {APIResponseType} from "./_types";
import type {getMostViewedFAQReqType,
    getMostViewedFAQResType,
    getCategoryReqType,
    getCategoryResType,
    getFAQbyCategoriesReqType,
    getFAQbyCategoriesResType} from './helpCenter.types';
import type {APIResponseStructureType} from '../util/types';

class HelpCenterMapping {
    validate: (req: Object)=>*;

    constructor(validateFun) {
        this.validate = validateFun;
    }

    getMostViewedReq(req:getMostViewedFAQReqType) {
        return req
    }

    getMostViewedRes(res: APIResponseStructureType): APIResponseType & { body:getMostViewedFAQResType } {
        const body = res;
        return (
            {
                withError: false,
                body:body
            }
        )
    }

    getCategoryReq(req:getCategoryReqType) {
        return req
    }

    getCategoryRes(res: APIResponseStructureType): APIResponseType & { body:getCategoryResType } {
        const body = res;
        return (
            {
                withError: false,
                body:body
            }
        )
    }

    getFAQbyCategoriesReq(req) {}

    getFAQbyCategoriesRes(res: APIResponseStructureType): APIResponseType & { body:getFAQbyCategoriesResType } {
        const body = res;
        return (
            {
                withError: false,
                body:body
            }
        )
    }
    getSearchReq(req) {}
    getSearchRes(res: APIResponseStructureType): APIResponseType & { body: getSearchResType} {
        const body = res;
        return (
            {
                withError: false,
                body:body
            }
        )
    }

}

export default HelpCenterMapping
