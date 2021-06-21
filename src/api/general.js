// @flow
import HelpCenterMapping from './helpCenter.mapping';
import type {APIHeaderType} from '../util/types';
import type {GetConsumerDetailsReqType} from './consumerMng.types';
import type {APIConstantsInterface} from './_constants.types';
import type {getMostViewedReqType} from './helpCenter.types';
import GeneralMapping from './general.mapping';
import type {
  AddToApplePayReqType,
  GetBanksListReqType,
  GetPromotionsListReqType,
  LOVReqType,
  UpdateProfileImgReqType,
  ConsumerFrequentContactsDetailsInquirReqType,
  ConsumerFrequentContactsDetailsInquirResType,
} from './general.types';

class General extends GeneralMapping {
  CallAPI: any;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: any, Constants): any {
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
        msgRqHdr,
      );
      return Promise.resolve(this.consumerContactsFilterRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPromotionsList(req: GetPromotionsListReqType): any {
    const FUNCTION_URL = 'banners';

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
        {headers: msgRqHdr},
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
        {},
        {headers: msgRqHdr},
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
        requestData,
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
        requestData,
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
        msgRqHdr,
      );
      return Promise.resolve(this.addToApplePayRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async consumerFrequentContactsDetailsInquir(
    req: ConsumerFrequentContactsDetailsInquirResType,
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
        {},
      );
      return Promise.resolve(
        this.consumerFrequentContactsDetailsInquirRes(response),
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default General;
