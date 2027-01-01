//@flow

import type {GetDeclarationReqType, GetDeclarationResType} from './quryType';
import {APIHeaderType} from 'src/util/types';
import EmkanMapping from './queryMapping';
import {CallAPITypes} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
class GetDeclaration extends EmkanMapping {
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
  async getDeclaration(req: GetDeclarationReqType): any {
    const FUNCTION_URL = 'v1/consumers/emkan-declaration';
    const requestData = this.getDeclarationReq(req);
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
      return Promise.resolve(this.getDeclarationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default GetDeclaration;
