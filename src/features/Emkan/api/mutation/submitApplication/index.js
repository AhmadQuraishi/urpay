//@flow

import type {
  SubmitApplicatonReqType,
  SubmitApplicatonResType,
} from './quryType';
import {APIHeaderType} from 'src/util/types';
import EmkanMapping from './queryMapping';
import {CallAPITypes} from 'src/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import FunctionURL from '../../constant';

class SubmitApplication extends EmkanMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }
  async submitApplication(req: SubmitApplicatonReqType): any {
    const requestData = this.submitApplicationReq({
      nid: req.nid,
      OTP: req.OTP,
      declaration: req.declaration,
    });
    const msgRqHdr: APIHeaderType = {otpToken: req.otpToken};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FunctionURL.SUBMIT_EMKAN_APPLICATION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.submitApplicationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default SubmitApplication;
