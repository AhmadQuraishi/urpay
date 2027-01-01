import type {APIConstantsInterface} from './_constants.types';
import OfferMapping from './offer.mapping';
import type {APIHeaderType} from '../util/types';
import type {
  GetAllOffersListReqType,
  GetOffersBySearchReqType,
  GetOffersListReqType,
} from './offer.types';
import {GetOfferDetailReqType} from './offer.types';

import {CallAPITypes} from 'urpay/types';
import {Util} from 'urpay/utils';
import axios from 'axios';
import i18n from '../i18next/i18n';
import _ from 'lodash';
import Env from 'urpay/env';
class Offer extends OfferMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getOffersList(req: GetOffersListReqType): any {
    const FUNCTION_URL = 'offers/getOffers';
    const requestData = this.getOfferListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getOfferListRes(response));
    } catch (e) {
      Util.Functions.Logging(`getOffersList-Offer ${e}`, 'error');
      return Promise.reject(e);
    }
  }
  async getAllOffersList(req: GetAllOffersListReqType): any {
    const FUNCTION_URL = 'offers/getOffers';
    const requestData = this.getAllOffersListReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getAllOffersListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getOffersDetails(req: GetOfferDetailReqType): any {
    const FUNCTION_URL = 'offers/getOffers';
    const requestData = this.getOfferDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getOfferDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getOffersGroups(req: GetOffersGroupsReqType): any {
    const FUNCTION_URL = 'offers/getOfferGroups';
    const requestData = this.getOfferDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getOfferGroupsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getOffersBySearch(req: GetOffersBySearchReqType): any {
    const FUNCTION_URL = 'offers/getOffersBySearch';
    const requestData = this.getOfferBySearchReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getOfferBySearchRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFirebaseOffersList(req) {
    const category = req ? `?category=${req}` : '';
    const FUNCTION_URL = `${Env.OFFERS_URL}${category}`;
    try {
      const response = await axios({metheod: 'get', url: FUNCTION_URL}).then(
        ({data}) => data
      );
      const res = response.map((item) => ({
        description:
          i18n.language === 'ar' ? item?.description_ar : item?.description,
        shortDescription:
          i18n.language === 'ar'
            ? item?.short_description_ar
            : item?.short_description_en,
        backgroundUrl: item?.image_en[0]?.url,
        merchantName:
          i18n.language === 'ar'
            ? item?.merchant?.name_ar
            : item?.merchant?.name,
        id: item?._id,
        logoUrl: item?.merchant?.url,
        offercategory: item?.offercategory,
        //offercategory: item.offercategory[0]?.val11,
        offerType: item?.type,
        bodyText: i18n.language === 'ar' ? item?.bodytext_ar : item?.bodyText,
        to: item?.to,
        howToRedeem:
          i18n.language === 'ar' ? item?.howtoredeem_ar : item?.howtoredeem,
        termsAndCondition:
          i18n.language === 'ar'
            ? item?.termsandcondition_ar
            : item?.termsandcondition,
        // location: {
        //   lat: item.branches?.[0]?.location?.latitude,
        //   long: item.branches?.[0]?.location?.longitude,
        // },
      }));
      return Promise.resolve(res);
    } catch (e) {
      console.log('???=======', e.response.data);
      return Promise.reject(e.response.data);
    }
  }
}

export default Offer;
