//@flow

import type {
  CancelEmkanApplicationReqType,
  CancelEmkanApplicationResType,
} from './quryType';
import type {APIHeaderType} from 'src/util/types';
import EmkanMapping from './queryMapping';
import type {CallAPITypes} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import FunctionURL from '../../constant';

class CancelEmkanApplication extends EmkanMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }
  async cancelEmkanApplication(req: CancelEmkanApplicationReqType): any {
    const requestData = this.cancelEmkanApplicationReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FunctionURL.CANCEL_EMKAN_APPLICATION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.cancelEmkanApplicationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default CancelEmkanApplication;
