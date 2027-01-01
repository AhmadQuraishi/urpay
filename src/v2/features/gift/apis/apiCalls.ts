// @flow

import type {APIHeaderType} from 'src/util/types';
import GiftMapping from './mapping';
import {CallAPITypes} from 'src/types';
import type {
  ValidateWalletContactReqType,
  ValidateGiftRequestReqType,
  CreateGiftRequestReqType,
  GetGiftRequestReqType,
} from './types';

class Gift extends GiftMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: any;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants: any) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  /**
   * Validate if a wallet contact can receive a gift
   */
  async validateWalletContact(req: ValidateWalletContactReqType): Promise<any> {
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

  /**
   * Validate gift request before sending
   */
  async validateGiftRequest(req: ValidateGiftRequestReqType): Promise<any> {
    const FUNCTION_URL = 'v1/transfers/gift-requests/validate';
    const requestData = this.validateGiftRequestReq(req);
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
      return Promise.resolve(this.validateGiftRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * Create/execute a gift request
   */
  async createGiftRequest(req: CreateGiftRequestReqType): Promise<any> {
    const FUNCTION_URL = 'v1/transfers/gift-request';
    const requestData = this.createGiftRequestReq(req);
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
      return Promise.resolve(this.createGiftRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * Get gift request list (received or sent)
   */
  async getGiftRequest(req: GetGiftRequestReqType): Promise<any> {
    const FUNCTION_URL = 'v1/transfers/gift-requests';
    const requestData = this.getGiftRequestReq(req);
    // Import i18n dynamically if needed, or pass as parameter
    let lang = 'EN';
    try {
      const i18n = require('src/i18next/i18n').default;
      lang = i18n.language === 'ar' ? 'AR' : 'EN';
    } catch (e) {
      // If i18n is not available, default to EN
    }
    const msgRqHdr: APIHeaderType = {
      lang,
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
      return Promise.resolve(this.getGiftRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * Gift Claim - Claim a gift request
   */
  async giftClaim(req: {requestId: string; action: string; transactionRequestType: string}): Promise<any> {
    const FUNCTION_URL = `v1/transfers/gift-requests/${req.requestId}`;
    const requestData = this.giftClaimReq({
      action: req.action,
      transactionRequestType: req.transactionRequestType,
    });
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

  /**
   * Get gift types and themes from Firebase
   * This is called through the controller pattern
   */
  async getGiftTypesFromFirebase(): Promise<any> {
    // This will be implemented to fetch from Firebase
    // Following the controller pattern as requested
    return Promise.resolve([]);
  }
}

export default Gift;
