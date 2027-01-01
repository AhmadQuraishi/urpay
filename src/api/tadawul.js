// @flow
import type {APIConstantsInterface} from './_constants.types';
import type {APIHeaderType} from '../util/types';
import TadawulMapping from './tadawul.mapping';

import {CallAPITypes} from 'urpay/types';

class Tadawul extends TadawulMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getPortfolios() {
    const FUNCTION_URL = 'v1/consumers/portfolios';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TADAWUL,
        },
        {},
        msgRqHdr
      );

      return Promise.resolve(this.getPortfoliosResponse(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPortfolioDetails(portfolioId: string, customerCode: string) {
    const FUNCTION_URL = `v1/consumers/portfolios/${portfolioId}`;
    const msgRqHdr: APIHeaderType = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TADAWUL,
        },
        {},
        msgRqHdr
      );

      return Promise.resolve(this.getPortfolioDetailResponse(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Tadawul;
