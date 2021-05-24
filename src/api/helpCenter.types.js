import type {APIResponseType} from '../util/types';

//======================== Class Interface ==============================

export interface HelpCenterInterface {
  getMostViewed(
    req: getMostViewedReqType,
  ): Promise<{body: getMostViewedResType} & APIResponseType>;

  getCategories(
    req: getCategoryReqType,
  ): Promise<{body: getCategoryResType} & APIResponseType>;

  getFAQbyCategories(
    req: getFAQbyCategoriesReqType,
  ): Promise<{body: getFAQbyCategoriesResType} & APIResponseType>;

  getSearch(
    req: getSearchReqType,
  ): Promise<{body: getSearchResType} & APIResponseType>;
}

//========================================================================
export const getMostViewedReqType = {};
export const getMostViewedResType = {};
export const getCategoryReqType = {};
export const getCategoryResType = {};
export const getFAQbyCategoriesReqType = {};
export const getFAQbyCategoriesResType = {};
export const getSearchReqType = {};
export const getSearchResType = {};
