// @flow
import type { APIConstantsInterface } from './_constants.types';

import { CallAPITypes } from 'urpay/types';
import GamesMapping from './games.mapping';
import {
  GenerateVoucherReq,
  GetEligibilityReq,
  UpdateRewardStatusReq,
} from './games.types';

class Games extends GamesMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getRewardList(invalidateCache = false) {
    const FUNCTION_URL = 'v1/remittance/reward-redemption/list';
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        {
          limit: 100,
          offset: 0,
        },
        null,
        invalidateCache
      );
      return Promise.resolve(this.generateVoucherRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async generateVouchers(req: GenerateVoucherReq): any {
    const FUNCTION_URL = 'v1/reward-redemption/generate-voucher';
    const msgRqHdr = {};
    const request = this.generateVoucherReq(req);
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        request,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.generateVoucherRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async rewardsEligibility(req: GetEligibilityReq): any {
    const FUNCTION_URL = 'v1/reward-redemption/eligibility';
    const msgRqHdr = {};
    const request = this.getEligibilityReq(req);
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        request,
        msgRqHdr
      );
      return Promise.resolve(this.getEligibilityRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateRewardStatus(req: UpdateRewardStatusReq): any {
    const FUNCTION_URL = 'v1/reward-redemption';
    const msgRqHdr = {};
    const request = this.updateRewardReq(req);
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        request,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.updateRewardStatusRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Games;
