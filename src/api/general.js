// @flow
import i18n from '../i18next/i18n';

import type {APIHeaderType} from '../util/types';
import {GetFirebaseEGiftCardsReqType} from './general.types';
import type {APIConstantsInterface} from './_constants.types';
import GeneralMapping from './general.mapping';
import type {
  AddToApplePayReqType,
  ApplicationVersionValidationReqType,
  ConsumerFrequentContactsDetailsInquirResType,
  GetBanksListReqType,
  GetListReqType,
  GetPromotionsListReqType,
  LOVReqType,
  SendChatNotificationReqType,
  UpdateProfileImgReqType,
  GetLOVsReqType,
} from './general.types';
import {Util} from 'urpay/utils';
import axios from 'axios';
import Env from '../../env';

import {CallAPITypes} from 'urpay/types';

class General extends GeneralMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async consumerContactsFilter(req: ConsumerContactsFilterReqType): Promise<> {
    const FUNCTION_URL = 'v1/consumers/mobiles/filter';
    const requestData = this.consumerContactsFilterReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.consumerContactsFilterRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async consumerContactsFilter2(req: ConsumerContactsFilterReqType): Promise<> {
    const FUNCTION_URL = 'v2/consumers/mobiles/filter';
    const requestData = this.consumerContactsFilterReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.consumerContactsFilterRes2(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async consumerContactsFilter3(req: ConsumerContactsFilterReqType): Promise<> {
    const FUNCTION_URL = 'v3/consumers/mobiles/filter';
    const requestData = this.consumerContactsFilterReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        requestData,
        msgRqHdr,
        null,
        {timeout: Util.RemoteConfig.getGeneralTimeout()},
        {},
        {},
        {enabled: true,
          TTL: 15
        }
      );
      return Promise.resolve(this.consumerContactsFilterRes2(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getList(req: GetListReqType): any {
    const FUNCTION_URL = `lovs/getlovsform?listID=${req}&lang=${i18n.language}`;

    // const requestData = this.getListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        {}
      );

      return Promise.resolve(this.getListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFirebasePromotionsList(req: GetPromotionsListReqType) {
    const path =
      req?.pageId === 'digitalProduct'
        ? Env?.DMP_FB_FUNCTIONS_BANNER_URL || 'getActiveMarketBanners_sit'
        : Env?.FIREBASE_FUNCTIONS_URL || 'getActiveBanners_sit';
    const FUNCTION_URL = `https://europe-west3-urpay-np101.cloudfunctions.net/${path}`;

    try {
      const response = await axios.get(FUNCTION_URL).then(({data}) => data);

      return Promise.resolve(this.getFirebasePromotionsListRes(response, req));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFirebaseEGiftCards(req: GetFirebaseEGiftCardsReqType) {
    const FUNCTION_URL = Env?.DMP_EGIFT_CARDS_FUNCTION_URL;

    try {
      const response = await axios.get(FUNCTION_URL).then(({data}) => data);

      return Promise.resolve(this.getFirebaseEGiftCardsListRes(response, req));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPromotionsList(req: GetPromotionsListReqType): any {
    const FUNCTION_URL = 'resources/getBannerByOS';

    const requestData = this.getPromotionsListReq(req);
    const msgRqHdr: APIHeaderType = {};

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
      return Promise.resolve(this.getPromotionsListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateProfileImg(req: UpdateProfileImgReqType): any {
    const FUNCTION_URL = 'upload';

    const requestData = this.updateProfileImgReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'multipart/form-data'};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.updateProfileImgRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLOV(req: LOVReqType): any {
    const FUNCTION_URL = 'v1/lookups';

    const requestData = this.getLOVReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getLOVRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getBanksList(req: GetBanksListReqType): any {
    const FUNCTION_URL = 'v1/banks';

    const requestData = this.getBanksListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getBanksListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addToApplePay(req: AddToApplePayReqType): any {
    const FUNCTION_URL = 'v1/cards/apple-pay/provisioning';

    const requestData = this.addToApplePayReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.addToApplePayRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async consumerFrequentContactsDetailsInquir(
    req: ConsumerFrequentContactsDetailsInquirResType
  ): any {
    const FUNCTION_URL = `v1/wallets/${req.walletId}/transactions/freq-contacts`;

    const requestData = this.consumerFrequentContactsDetailsInquirReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        {},
        {}
      );
      return Promise.resolve(
        this.consumerFrequentContactsDetailsInquirRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getConsumerOccupation(req: {
    listID?: string,
    val5?: string,
    walletOccupation?: string,
  }) {
    const FUNCTION_URL = 'lovs';

    const requestData = this.getConsumerOccupationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getConsumerOccupationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getWeather(req) {
    const FUNCTION_URL = '';

    const requestData = this.getWeatherReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WEATHER,
        },
        {},
        msgRqHdr,
        requestData,
        {headers: msgRqHdr}
      );
      return Promise.resolve(this.getWeatherRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async applicationVersionValidation(req: ApplicationVersionValidationReqType) {
    const FUNCTION_URL = `v1/channels/apps/${req.appId}/version/validate`;

    const requestData = this.applicationVersionValidationReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.applicationVersionValidationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getConsumersChatProfiles(req): res {
    const FUNCTION_URL = 'v1/consumers/chat/profiles';

    const requestData = this.getConsumersChatProfilesReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GENERAL,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getConsumersChatProfilesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTermsAndConditions(req) {
    const FUNCTION_URL = `resources?channel=${Util.Constants.CHANNEL_ID}&type_id=termsAndConditions`;
    try {
      const response = await this.CallAPI('get', {
        url: FUNCTION_URL,
        type: this.CONSTANTS.API_URL_TYPES.STRAPI,
      });
      return Promise.resolve(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async sendChatNotification(req: SendChatNotificationReqType) {
    const FUNCTION_URL = 'v1/chat-notification/send';

    const requestData = this.sendChatNotificationReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.sendChatNotificationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getAppURL(req: any): any {
    const FUNCTION_URL = 'popup-enhances';

    // const requestData = this.getListReq(req);
    // const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        {}
      );
      return Promise.resolve(this.getAppURLRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getSplashScreen(req: any) {
    const FUNCTION_URL = 'popup-enhance/getSplashScreenImage';
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        {}
      );
      return Promise.resolve(this.getSplashScreenRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getRatingFN(req: any): any {
    const FUNCTION_URL = 'ratings/getRating';
    const requestData = this.getRatingFNReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI_BLOCKED,
        },

        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getRatingFNRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deleteProfileImage(req: any) {
    const FUNCTION_URL = 'upload/deleteImage';
    const requestData = this.deleteProfileImageReq(req);
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        requestData
      );
      return Promise.resolve(this.deleteProfileImageRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLOVs(req: GetLOVsReqType): any {
    const FUNCTION_URL =
      'starpi%2Flovs%201.json?alt=media&token=fe6be1c3-d3b8-46b9-b88a-4b8b90166795';
    const requestData = this.getLOVsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.BASE_FIREBASE_STORAGE_URL,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getLOVsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default General;
