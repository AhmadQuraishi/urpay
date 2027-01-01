import type {APIConstantsInterface} from './_constants.types';
import type {APIHeaderType} from '../util/types';
import type {
  GetStatusReqType,
  GetStatusResType,
  GetToBeAnsweredReqType,
  GetToBeAnsweredResType,
  SaveAnswerReqType,
  SaveAnswerResType,
} from './survey.types';
import SurveyMapping from './survey.mapping';

import {CallAPITypes} from 'urpay/types';

class Survey extends SurveyMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getStatus(req: GetStatusReqType): GetStatusResType {
    const requestData = this.getStatusReq(req);

    const FUNCTION_URL = '/status?' + requestData;

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SURVEY,
        },
        {},
        msgRqHdr,
      );
      return Promise.resolve(this.getStatusRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getToBeAnswered(req: GetToBeAnsweredReqType): GetToBeAnsweredResType {
    const requestData = this.getToBeAnsweredReq(req);

    const FUNCTION_URL = '/after-login';

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SURVEY,
        },
        {},
        msgRqHdr,
      );
      return Promise.resolve(this.getToBeAnsweredRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async saveAnswer(req: SaveAnswerReqType): SaveAnswerResType {
    const requestData = this.saveAnswerReq(req);

    const FUNCTION_URL = '';

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SURVEY,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.saveAnswerRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Survey;
