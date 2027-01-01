//@flow

import type {GetApplicationsReqType} from './quryType';
import {APIHeaderType} from 'src/util/types';
import QueryMapping from './queryMapping';
import {CallAPITypes} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';

class GetApplications extends QueryMapping {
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
  async getApplications(req: GetApplicationsReqType): any {
    let FUNCTION_URL = 'v1/consumers/emkan-applications';
    console.log('/emkan-applications', req, this.CONSTANTS, this.CallAPI);
    if (req?.applicationStatus) {
      FUNCTION_URL += `?applicationStatus=${req?.applicationStatus}`;
    }
    const requestData = this.getApplicationsReq(req);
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
        {},
        {},
        true,
      );
      return Promise.resolve(this.getApplicationsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default GetApplications;
