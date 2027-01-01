import type {APIHeaderType} from '../util/types';
import type {APIConstantsInterface} from './_constants.types';
import {CallAPITypes} from 'urpay/types';
import type {InitiateMobileChangeRequestType} from './updateMobileNumber.types';
import UpdateMobileNumberMapping from './updateMobileNumber.mapping';


class UpdateMobileNumber extends UpdateMobileNumberMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants:APIConstantsInterface): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async initiateMobileChange(req: InitiateMobileChangeRequestType): any {
    const FUNCTION_URL = 'v1/consumers/mobile-change-verification/initiate';
    const requestData = this.initiateMobileChangeReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MOBILE_CHANGE,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.initiateMobileChangeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default UpdateMobileNumber;
