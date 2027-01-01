// @flow

import type {APIHeaderType, APIResponseType} from '../util/types';
import MarketplaceMapping from './marketplace.mapping';
import type {
  ExecuteURpayMarketpalcePaymentReqType,
  InitiateURpayMarketpalcePaymentReqType,
} from './marketplace.types';

import {CallAPITypes} from 'urpay/types';

class Marketplace extends MarketplaceMapping {
  CallAPI: CallAPITypes;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async executeURpayMarketpalcePayment(
    req: ExecuteURpayMarketpalcePaymentReqType
  ): any {
    const FUNCTION_URL = 'v1/payments/marketplace/execute';

    const requestData = this.executeURpayMarketpalcePaymentReq(req);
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
      return Promise.resolve(this.executeURpayMarketpalcePaymentRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async initiateURpayMarketpalcePayment(
    req: InitiateURpayMarketpalcePaymentReqType
  ): any {
    const FUNCTION_URL = 'v1/payments/marketplace/initiate';

    const requestData = this.initiateURpayMarketpalcePaymentReq(req);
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
      return Promise.resolve(this.initiateURpayMarketpalcePaymentRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Marketplace;
