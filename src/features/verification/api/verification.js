//@flow

import {CallAPITypes} from 'urpay/types';
import type {APIConstantsInterface} from '../../../api/_constants.types.ts';
import VerificationMapping from './verification.mapping.js';
import type {
  GetNafathRequestStatusTypeReqType,
  GetNafathRequestStatusTypeResType,
} from './verification.types';
import type {
  APIHeaderType,
  ResponseWrapper,
} from '../../../types/utils/index.ts';

class Verification extends VerificationMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface
  ): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getNafathRequestStatus(
    req: GetNafathRequestStatusTypeReqType
  ): Promise<ResponseWrapper<GetNafathRequestStatusTypeResType | null>> {
    const FUNCTION_URL = `v1/consumers/nafath-requests/${req.nafathRequestId}/status`;
    const msgRqHdr: Partial<APIHeaderType> = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.AUTH,
        },
        {},
        {},
        {},
        {},
        true
      );
      return Promise.resolve(this.getNafathRequestStatusRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Verification;
