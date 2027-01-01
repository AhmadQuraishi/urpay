//@flow

import type {CreateCustomerReqType, CreateCustomerResType} from './quryType';
import {APIHeaderType} from 'src/util/types';
import EmkanMapping from './queryMapping';
import {CallAPITypes} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import FunctionURL from '../../constant';

class CreateCustomer extends EmkanMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }
  async createCustomer(req: CreateCustomerReqType): any {
    const requestData = this.createCustomerReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FunctionURL.CREATE_EMKAN_CUSTOMER_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.createCustomerRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default CreateCustomer;
