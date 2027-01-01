import DynamicVersionsMapping from './dynamicVersions.mapping';
import type {APIHeaderType} from '../util/types';

import {CallAPITypes} from 'urpay/types';

class DynamicVersions extends DynamicVersionsMapping {
  CallApi: CallAPITypes;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  //get the big object with all the versions (localization, personas, themes etc.)
  async dynamicVersions(req: any): any {
    return
    const FUNCTION_URL = 'properties/dynamicVersions';
    const requestData = this.dynamicVersionsReq(req);
    const msgRqHdr: APIHeaderType = {};
    const body = req;
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.STRAPI,
        },
        body,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.dynamicVersionsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}
export default DynamicVersions;
