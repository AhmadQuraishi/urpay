// @flow
import ARBMapping from './arb.mapping';
import type {GetARBCustomerReqType} from './arb.types';
import type {APIConstantsInterface} from './_constants.types';

import {CallAPITypes} from 'urpay/types';

class ARB extends ARBMapping {
  validate: (req: Object) => *;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getARBCustomer(req: GetARBCustomerReqType): any {
    const FUNCTION_URL = `v1/arb/customer?mobileNumber=${req.mobileNumber}`;
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.ARB,
        },
        null,
        msgRqHdr
      );
      return Promise.resolve(this.GetARBCustomerRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default ARB;
