import type {APIResponseType} from '../util/types';


//======================== Class Interface ==============================

export interface HelpCenterInterface {

    getMostViewed(req: getMostViewedReqType): Promise<{ body: getMostViewedResType } & APIResponseType>,
    getCategories(req:getCategoryReqType): Promise<{ body: getCategoryResType } & APIResponseType>,
};


//========================================================================
export const getMostViewedReqType = {}
export const getMostViewedResType = {}
export const getCategoryReqType = {}
export const getCategoryResType = {}
