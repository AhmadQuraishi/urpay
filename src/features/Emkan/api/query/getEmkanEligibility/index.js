//@flow

import type {GetEmkanEligibilityReqType} from './quryType';
import type {APIHeaderType} from 'src/util/types';
import {CallAPITypes} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import QueryMapping from './queryMapping';
export default class GetEmkanEligibility extends QueryMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface,
  ): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }
  async getEmkanEligibility(req: GetEmkanEligibilityReqType): any {
    const FUNCTION_URL = 'v1/consumers/emkan-eligibility';
    const requestData = this.getEmkanEligibilityReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.getEmkanEligibilityRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}
