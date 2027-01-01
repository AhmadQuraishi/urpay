import {GetWesternUnionEstimateReqType, WUCancelReqType} from './westernunion.types';
import WesternUnionMapping from './westernunion.mapping';
import type {APIHeaderType} from '../util/types';
import type {APIConstantsInterface} from './_constants.types';

import {CallAPITypes} from 'urpay/types';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import { buildRemittanceEventData, REMITTANCE_DATA } from '../firebase/firebaseAnalytics/analyticApis';

class WesternUnion extends WesternUnionMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async estimatePrice(req: GetWesternUnionEstimateReqType): any {
    const FUNCTION_URL = 'v1/wu/price-estimator';
    const requestData = this.getWUPriceEstimateReq(req);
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
      return Promise.resolve(this.getWUPriceEstimateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateWUTransfer(req: any): any {
    const FUNCTION_URL = 'v1/transfers/WU/validate';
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
      return Promise.resolve(this.getWUValidateTransactionRes(response,req));
    } catch (e) {
         analyticsService.logEvent(
        REMITTANCE_DATA.REMITTANCE_VALIDATION_FAILED,
        buildRemittanceEventData(req)
      );
      return Promise.reject(e);
    }
  }

  async executeWesternUnionTransfer(req: any): any {
    const FUNCTION_URL = 'v1/transfers/wu/execute';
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
      return Promise.resolve(this.getWUExecuteTransactionRes(response,req));
    } catch (e) {
         analyticsService.logEvent(
        REMITTANCE_DATA.REMITTANCE_EXECUTE_FAILED,
        buildRemittanceEventData(req)
      );
      return Promise.reject(e);
    }
  }

  async cancelWesternUnionTransaction(req: WUCancelReqType): any {
    const FUNCTION_URL = 'v1/transfers/WesternUnion/cancel';
    const requestData = this.getCancelWUTxnReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.getGenericRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async resolveForm(req: any): any {
    const FUNCTION_URL = 'v1/consumers/WU/additional-info';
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
      return Promise.resolve(this.getGenericRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getRequiredFields(req: any): any{
    const FUNCTION_URL = 'v1/WU/requiredfields';
    const msgRqHdr: APIHeaderType = {};
    const requestData = req;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getRequiredFieldsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default WesternUnion;
