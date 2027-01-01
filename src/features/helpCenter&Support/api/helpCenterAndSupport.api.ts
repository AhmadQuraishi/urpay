import type {
  HelpAndSupportInterface,
  getMostViewedReqType,
  getCategoryReqType,
  getFAQbyCategoriesReqType,
  getSearchReqType,
  getLovCitiesReqType,
  getLovCarBrandReqType,
  getLovCarTypeReqType,
  getLovCarColorReqType,
  CreateCaseRequestType,
  RetrieveTicketList,
  RetreiveCaseRequestType,
  DataAccessTicketResultInquiryReqType,
} from './helpCenterAndSupport.types';
import {HelpAndSupportMapping} from './helpCenterAndSupport.mapping';
import i18n from 'src/i18next/i18n';

export class HelpCenterAndSupportApi
  extends HelpAndSupportMapping
  implements HelpAndSupportInterface
{
  CallAPI: any;
  CONSTANTS: any;

  constructor(validationFunction: any, callAPI: any, Constants: any) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  // used
  // --- Help Center Methods ---
  async getMostViewed(params: getMostViewedReqType): Promise<any> {
    const FUNCTION_URL =
      'starpi%2FFAQs2.json?alt=media&token=dd3a9c38-3e62-4ccc-8849-1c83a8c0506f';
    const requestData = {};
    const msgRqHdr = {};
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
        {headers: msgRqHdr}
      );
      return Promise.resolve(this.getMostViewedRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCategories(params: getCategoryReqType): Promise<any> {
    const FUNCTION_URL = 'short-texts/searchFinder';
    const requestData = {
      searchable: undefined,
      model: 'category',
    };
    const msgRqHdr = {};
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
        {headers: msgRqHdr}
      );
      return Promise.resolve(this.getCategoryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFAQbyCategories(req: getFAQbyCategoriesReqType): Promise<any> {
    const FUNCTION_URL = req === '' ? 'short-texts/normalFinder' : 'contents';
    const requestData = {
      feild: req === '' ? 'answer' : undefined,
      contentType: 'QS',
      category: req === '' ? undefined : req,
    };
    const msgRqHdr = {};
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
        {headers: msgRqHdr}
      );
      return Promise.resolve(this.getFAQbyCategoriesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getSearch(req: getSearchReqType): Promise<any> {
    const FUNCTION_URL = 'short-texts/searchFinder';
    const requestData = {
      searchable: req,
    };
    const msgRqHdr = {};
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
        {headers: msgRqHdr}
      );
      return Promise.resolve(this.getSearchRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLovCities(params: getLovCitiesReqType): Promise<any> {
    const FUNCTION_URL = 'lovs/getlovsform?listID=005&lang=en';
    const requestData = {};
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr,
        {headers: msgRqHdr}
      );
      return Promise.resolve(this.getCitiesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLovCitiesAr(params: getLovCitiesReqType): Promise<any> {
    const FUNCTION_URL = `lovs/getlovsform?listID=005&lang=${i18n.language}`;
    const requestData = {};
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getCitiesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCitiesOffers(params: getLovCitiesReqType): Promise<any> {
    const FUNCTION_URL = `lovs/getlovsform?listID=005&lang=${i18n.language}`;
    const requestData = {};
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr,
        {headers: msgRqHdr}
      );
      return Promise.resolve(this.getOffersCityRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLovCarBrands(params: getLovCarBrandReqType): Promise<any> {
    const FUNCTION_URL = 'lovs?listID=007';
    const requestData = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        {},
        {}
      );
      return Promise.resolve(this.getCarBrandRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLovCarTypes(params: getLovCarTypeReqType): Promise<any> {
    const FUNCTION_URL = 'lovs?listID=009';
    const requestData = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        {},
        {}
      );
      return Promise.resolve(this.getCarTypeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLovCarColors(params: getLovCarColorReqType): Promise<any> {
    const FUNCTION_URL = 'lovs?listID=008';
    const requestData = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        {},
        {}
      );
      return Promise.resolve(this.getCarColorRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // used
  async createCase(req: CreateCaseRequestType): Promise<any> {
    const FUNCTION_URL = 'v1/ticket/create';
    const requestData = this.createCaseReq(req);
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HELP_AND_SUPPORT,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createCaseRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTicketList(req: RetrieveTicketList): Promise<any> {
    const FUNCTION_URL = `v1/ticket/retrieve?statusCategory=${req.statusCategory}&offset=${req.offset}&limit=${req.limit}`;
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HELP_AND_SUPPORT,
        },
        null,
        msgRqHdr
      );
      return Promise.resolve(this.getCaseListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // used
  async getTicketDetails(req: RetreiveCaseRequestType): Promise<any> {
    const FUNCTION_URL = `v1/ticket/retrieve-details?caseNumber=${req}`;
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HELP_AND_SUPPORT,
        },
        null,
        msgRqHdr
      );
      return Promise.resolve(this.retrieveCaseRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // used
  async cancelTicket(req: {caseNumber: string}): Promise<any> {
    const FUNCTION_URL = `v1/ticket/cancel`;
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HELP_AND_SUPPORT,
        },
        {
          caseNumber: req.caseNumber,
        },
        msgRqHdr
      );
      return Promise.resolve(this.cancelTicketRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // used
  async reopenTicket(req: {
    caseNumber: string;
    description: string;
  }): Promise<any> {
    const FUNCTION_URL = `v1/ticket/reopen`;
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HELP_AND_SUPPORT,
        },
        {
          caseNumber: req.caseNumber,
          ReopenReason: req.description,
        },
        msgRqHdr
      );
      return Promise.resolve(this.reopenTicketRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // Data Access Ticket Result Inquiry API
  async dataAccessTicketResultInquiry(
    req: DataAccessTicketResultInquiryReqType
  ): Promise<any> {
    const FUNCTION_URL = `v1/data-access/ticket/${req.ticketId}/results`;
    const msgRqHdr = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HELP_AND_SUPPORT,
        },
        null,
        msgRqHdr
      );
      return Promise.resolve(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }
}
