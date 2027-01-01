//@flow

import type {
  ConfirmEmkanApplicationReqType,
  ConfirmEmkanApplicationResType,
} from './quryType';
import {APIHeaderType} from 'src/util/types';
import EmkanMapping from './queryMapping';
import {CallAPITypes} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import FunctionURL from '../../constant';

export class ConfirmEmkanApplication extends EmkanMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }
  async confirmEmkanApplication(req: ConfirmEmkanApplicationReqType): any {
    const requestData = this.confirmEmkanApplicationReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FunctionURL.CONFIRM_EMKAN_APPLICATION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.confirmEmkanApplicationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

// export default confirmEmkanApplication;
