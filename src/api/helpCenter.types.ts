import type {APIResponseType} from '../util/types';

//======================== Class Interface ==============================

export interface HelpCenterInterface {
  getMostViewed(
    req: getMostViewedReqType
  ): Promise<{body: getMostViewedResType} & APIResponseType>;

  getCategories(
    req: getCategoryReqType
  ): Promise<{body: getCategoryResType} & APIResponseType>;

  getFAQbyCategories(
    req: getFAQbyCategoriesReqType
  ): Promise<{body: getFAQbyCategoriesResType} & APIResponseType>;

  getSearch(
    req: getSearchReqType
  ): Promise<{body: getSearchResType} & APIResponseType>;
  getLovCities(
    req: getLovCitiesReqType
  ): Promise<{body: getLovCitiesResType} & APIResponseType>;
  getLovCitiesAr(
    req: getLovCitiesReqType
  ): Promise<{body: getLovCitiesResType} & APIResponseType>;
  getCitiesOffers(
    req: getLovCitiesResType
  ): Promise<{body: getLovCitiesResType} & APIResponseType>;
  getLovCarBrands(
    req: getLovCarBrandReqType
  ): Promise<{body: getLovCarBrandResType} & APIResponseType>;
  getLovCarTypes(
    req: getLovCarTypeReqType
  ): Promise<{body: getLovCarTypeResType} & APIResponseType>;
  getLovCarColors(
    req: getLovCarColorReqType
  ): Promise<{body: getLovCarColorResType} & APIResponseType>;
}

//========================================================================
export type getMostViewedReqType = {};
export type getMostViewedResType = {};
export type getCategoryReqType = {};
export type getCategoryResType = {};
export type getFAQbyCategoriesReqType = {};
export type getFAQbyCategoriesResType = {};
export type getSearchReqType = {};
export type getSearchResType = {};
export type getLovCitiesReqType = {};
export type getLovCitiesResType = {};
export type getLovCarBrandReqType = {};
export type getLovCarBrandResType = {};
export type getLovCarTypeReqType = {};
export type getLovCarTypeResType = {};
export type getLovCarColorReqType = {};
export type getLovCarColorResType = {};
export type APIResponseType = {};
