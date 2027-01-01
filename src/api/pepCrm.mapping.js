// @flow

import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  PEPCRMQuestionnairesReqType,
  PEPCRMQuestionnairesResType,
  PEPCRMCreateReqType,
  PEPCRMCreateResType,
} from './pepCrm.types';

class PepCrmMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getQuestionnairesReq(req: PEPCRMQuestionnairesReqType) {
    return {
      pepType: req.pepType,
    };
  }

  getQuestionnairesRes(
    res: any
  ): {body: PEPCRMQuestionnairesResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body,
    };
  }

  createReq(req: PEPCRMCreateReqType) {
    return {
      customerId: req.customerId,
      customerType: req.customerType,
      poi: req.poi,
      poiType: req.poiType,
      source: req.source,
      position: req.position,
      questionAnswers: req.questionAnswers,
      pepType: req.pepType,
    };
  }

  createRes(
    res: any
  ): {body: PEPCRMCreateResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body,
    };
  }
}

export default PepCrmMapping;
