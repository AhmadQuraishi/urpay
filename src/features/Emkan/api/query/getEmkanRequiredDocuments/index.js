//@flow

import type {GetDocumentsReqType, GetDocumentsResType} from './quryType';
import {APIHeaderType} from 'src/util/types';
import EmkanMapping from './queryMapping';
import {CallAPITypes} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';

class getEmkanRequiredDocuments extends EmkanMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }
  async getEmkanRequiredDocuments(req: GetDocumentsReqType): any {
    let FUNCTION_URL = `v1/consumers/emkan-documents?applicationId=${req?.applicationId}`;
    const requestData = this.getDocumentsReq(req);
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
      return Promise.resolve(this.getDocumentsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default getEmkanRequiredDocuments;
