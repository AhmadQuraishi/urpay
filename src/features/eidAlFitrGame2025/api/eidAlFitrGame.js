// @flow

import type {APIConstantsInterface} from '../../../api/_constants.types';
import type {CallAPITypes} from '../../../types/api';

import type {APIResponseType} from '../../../util/types';
import EidAlFitrGameMapping from './eidAlFitrGame.mapping';
import type {
  ExecuteEidGameReqType,
  ExecuteEidGameResType,
  ValidateEidGameEligibilityReqType,
  ValidateEidGameEligibilityResType,
} from './eidAlFitrGame.types';

class EidAlFtrGame extends EidAlFitrGameMapping {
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

  async executeEidGame(
    req: ExecuteEidGameReqType
  ): Promise<{body: ExecuteEidGameResType} | APIResponseType> {
    const FUNCTION_URL = 'v1/eid-game/execute';
    const requestData = this.executeEidGameReq(req);
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.executeEidGameRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateEidGameEligibility(
    req: ValidateEidGameEligibilityReqType
  ): Promise<{body: ValidateEidGameEligibilityResType} | APIResponseType> {
    const FUNCTION_URL = 'v1/eid-game/eligibility/validate';
    const requestData = this.validateEidGameEligibilityReq(req);
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateEidGameEligibilityRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default EidAlFtrGame;
