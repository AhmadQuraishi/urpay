import {GetRiaPriceEstimateReqType} from './ria.types';

import RiaMapping from 'src/api/ria.mapping';
import {CallAPITypes} from 'urpay/types';
import type {APIHeaderType} from '../util/types';
import type {APIConstantsInterface} from './_constants.types';


class Ria extends RiaMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async estimatePrice(
    req: GetRiaPriceEstimateReqType,
  ): any {
    const FUNCTION_URL = 'v1/ria/price-estimator';
    const requestData = this.getRiaPriceEstimateReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getRiaPriceEstimateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateRiaTransfer(req: any,
  ): any {
    const FUNCTION_URL = 'v1/ria/international-transfers/validate';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        msgRqHdr,
      );
      return Promise.resolve(this.validateRiaTransferRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeRiaTransfer(req: any): any {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: `v1/ria/international-transfers/execute`,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        req,
      );
      return Promise.resolve(this.executeRiaTransferRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async riaCancelTransfer(req) {
    const FUNCTION_URL = 'v1/ria/cancel';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        {},
      );
      return Promise.resolve(this.cancelRiaRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async resolveForm(req: any): any {
    const FUNCTION_URL = 'v1/consumers/RIA/additional-info';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        msgRqHdr,
      );
      // Using cancel response as it is generic
      return Promise.resolve(this.cancelRiaRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Ria;
