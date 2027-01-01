import HelpCenterMapping from './helpCenter.mapping';
import type {APIHeaderType} from '../util/types';
import type {APIConstantsInterface} from './_constants.types';
import type {getMostViewedReqType} from './helpCenter.types';
import i18n from 'i18next';
import {
  getLovCarBrandReqType,
  getLovCarColorReqType,
  getLovCarTypeReqType,
} from './helpCenter.types';

import {CallAPITypes} from 'urpay/types';

class HelpCenter extends HelpCenterMapping {
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getMostViewed(params): Promise<*> {
    const FUNCTION_URL = 'starpi%2FFAQs2.json?alt=media&token=dd3a9c38-3e62-4ccc-8849-1c83a8c0506f';
    const requestData = {};
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.BASE_FIREBASE_STORAGE_URL,
        },
        requestData,
        msgRqHdr,
        params,
        {headers: msgRqHdr},
      );
      return Promise.resolve(this.getMostViewedRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCategories(): Promise<*> {
    const FUNCTION_URL = 'short-texts/searchFinder';
    const requestData = {
      searchable: undefined,
      model: 'category',
    };
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        {},
        msgRqHdr,
        requestData,
        {headers: msgRqHdr},
      );
      return Promise.resolve(this.getCategoryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFAQbyCategories(req): Promise<*> {
    const FUNCTION_URL = req === '' ? 'short-texts/normalFinder' : 'contents';
    const requestData = {
      feild: req === '' ? 'answer' : undefined,
      contentType: 'QS',
      category: req === '' ? undefined : req,
    };
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        {},
        msgRqHdr,
        requestData,
        {headers: msgRqHdr},
      );
      return Promise.resolve(this.getFAQbyCategoriesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getSearch(req): Promise<*> {
    const FUNCTION_URL = 'short-texts/searchFinder';
    const requestData = {
      searchable: req,
    };
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        {},
        msgRqHdr,
        requestData,
        {headers: msgRqHdr},
      );
      return Promise.resolve(this.getSearchRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getLovCities(params: getLovCitiesReqType): Promise<*> {
    const FUNCTION_URL = 'lovs/getlovsform?listID=005&lang=en';
    const requestData = {};
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr,
        {headers: msgRqHdr},
      );
      return Promise.resolve(this.getCitiesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getLovCitiesAr(params: getLovCitiesReqType): Promise<*> {
    const FUNCTION_URL = `lovs/getlovsform?listID=005&lang=${i18n.language}`;
    const requestData = {};
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr,
        // {headers: msgRqHdr},
      );
      return Promise.resolve(this.getCitiesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getCitiesOffers(params: getLovCitiesReqType): Promise<*> {
    const FUNCTION_URL = `lovs/getlovsform?listID=005&lang=${i18n.language}`;
    const requestData = {};
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr,
        {headers: msgRqHdr},
      );
      return Promise.resolve(this.getOffersCityRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getLovCarBrands(params: getLovCarBrandReqType): Promise<*> {
    const FUNCTION_URL = 'lovs?listID=007';
    const requestData = {};
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        {},
        {},
      );
      return Promise.resolve(this.getCarBrandRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getLovCarTypes(params: getLovCarTypeReqType): Promise<*> {
    const FUNCTION_URL = 'lovs?listID=009';
    const requestData = {};
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        {},
        {},
      );
      return Promise.resolve(this.getCarTypeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getLovCarColors(params: getLovCarColorReqType): Promise<*> {
    const FUNCTION_URL = 'lovs?listID=008';
    const requestData = {};
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        {},
        {},
      );
      return Promise.resolve(this.getCarColorRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default HelpCenter;
