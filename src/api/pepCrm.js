// @flow
import type {APIConstantsInterface} from './_constants.types';
import type {
  PEPCRMQuestionnairesReqType,
  PEPCRMQuestionnairesResType,
  PEPCRMCreateReqType,
  PEPCRMCreateResType,
} from './pepCrm.types';
import PepCrmMapping from './pepCrm.mapping';

import {CallAPITypes} from 'urpay/types';

class PepCrm extends PepCrmMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getQuestionnaires(
    req: PEPCRMQuestionnairesReqType
  ): Promise<PEPCRMQuestionnairesResType> {
    const params = this.getQuestionnairesReq(req);
    const FUNCTION_URL = 'v1/customer/pep-crm/questionnaires';
    const header = {
      xRequestId: req.requestId,
      lang: req.sessionLanguage,
    };

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        header,
        params
      );
      return Promise.resolve(this.getQuestionnairesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async create(req: PEPCRMCreateReqType): Promise<PEPCRMCreateResType> {
    const requestData = this.createReq(req);
    const FUNCTION_URL = 'v1/customer/pep-crm/create';
    const header = {
      xRequestId: req.requestId,
      lang: req.sessionLanguage,
    };
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        header
      );
      return Promise.resolve(this.createRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default PepCrm;
