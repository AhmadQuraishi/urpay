// @flow

import type {APIHeaderType, APIResponseType} from '../util/types';

import SendGiftMapping from './sendGifts.mapping';
import type {
  ValidateGiftReqType,
  ValidatWallettoContactReqType,
} from '../util/types';

import {CallAPITypes} from 'urpay/types';
import i18n from 'src/i18next/i18n';
import type {GetGiftRequestType} from './sendGift.types';

class SendGift extends SendGiftMapping {
  CallAPI: CallAPITypes;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async ValidateGiftRequest(req: ValidateGiftReqType): any {
    const FUNCTION_URL = 'v1/transfers/gift-requests/validate';
    const requestData = this.validateGiftReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SENDGIFT,
        },

        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateGiftRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async CreateGiftRequest(req: ValidateGiftReqType): any {
    const FUNCTION_URL = 'v1/transfers/gift-request';
    const requestData = this.validateGiftReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SENDGIFT,
        },

        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateGiftRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async ValidateWalletContact(req: ValidatWallettoContactReqType): any {
    const FUNCTION_URL = 'v1/transfers/wallet-to-contact/validate';
    const requestData = this.validateWalletContactReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SENDGIFT,
        },

        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateWalletContactRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetGiftRequest(req: GetGiftRequestType): any {
    const FUNCTION_URL = 'v1/transfers/gift-requests';
    const requestData = this.getGiftReq(req);
    const msgRqHdr: APIHeaderType = {
      lang: i18n.language === 'ar' ? 'AR' : 'EN',
    };
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SENDGIFT,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getGiftRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  //GiftClaim
  async GiftClaim(req: GetGiftRequestType): any {
    const FUNCTION_URL = `v1/transfers/gift-requests/${req.requestId}`;
    const requestData = this.giftClaimReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SENDGIFT,
        },

        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.giftClaimRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default SendGift;
