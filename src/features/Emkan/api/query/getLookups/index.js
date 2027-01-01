//@flow

import type {GetLookupsReqType} from './quryType';
import {APIHeaderType} from 'src/util/types';
import EmkanMapping from './queryMapping';
import {CallAPITypes} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';

class GetLookups extends EmkanMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }
  async getLookups(req: GetLookupsReqType): any {
    const requestData = this.getLookupsReq(req);
    const msgRqHdr: APIHeaderType = {};
    let FUNCTION_URL = 'v1/consumers/emkan-lookups';
    if (requestData?.lookupType) {
      FUNCTION_URL += `?lookupType=${requestData?.lookupType}`;
    }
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
      return Promise.resolve(this.getLookupsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default GetLookups;
