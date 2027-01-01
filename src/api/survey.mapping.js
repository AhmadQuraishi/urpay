// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  GetStatusReqType,
  GetStatusResType,
  GetToBeAnsweredReqType,
  GetToBeAnsweredResType,
  SaveAnswerReqType,
  SaveAnswerResType,
} from './survey.types';
import {identity, pickBy} from 'lodash';

class SurveyMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getStatusReq(req: GetStatusReqType) {
    const params = pickBy(req, identity);
    return new URLSearchParams(params).toString();
  }

  getStatusRes(res: any): {body: GetStatusResType | null} & APIResponseType {
    const body = res.body;
    const validate = null;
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

  getToBeAnsweredReq(req: GetToBeAnsweredReqType) {
    const params = pickBy(req, identity);
    return new URLSearchParams(params).toString();
  }

  getToBeAnsweredRes(
    res: any
  ): {body: GetToBeAnsweredResType | null} & APIResponseType {
    const body = res.body;
    const validate = null;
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

  saveAnswerReq(req: SaveAnswerReqType) {
    return {
      surveyStatus: req.surveyStatus,
      templateId: req.templateId,
      recordId: req.recordId,
      answer1: req.answer1,
      answer2: req.answer2 == 'Other' ? req.answer2Other : req.answer2,
      answer3: req.answer3,
      answer4: req.answer4,
    };
  }

  saveAnswerRes(res: any): SaveAnswerResType & APIResponseType {
    const body = res.body;
    const validate = null;
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      surveyId: body.surveyId,
    };
  }
}

export default SurveyMapping;
