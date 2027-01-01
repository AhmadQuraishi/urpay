//@flow

import type {SetDeclarationReqType, SetDeclarationResType} from './quryType';
import {APIHeaderType} from 'src/util/types';
import EmkanMapping from './queryMapping';
import {CallAPITypes} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import FunctionURL from '../../constant';

class SetDeclaration extends EmkanMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }
  async setDeclaration(req: SetDeclarationReqType): any {
    const requestData = this.getSetDeclarationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FunctionURL.SET_EMKAN_DECLARATION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.getSetDeclarationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default SetDeclaration;
