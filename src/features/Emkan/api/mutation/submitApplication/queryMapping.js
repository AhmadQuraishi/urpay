//@flow

import _ from 'lodash';
import {emkanDeclaration} from 'src/features/Emkan/api/utils';
import type {
  SubmitApplicatonReqType,
  SubmitApplicatonResType,
} from './quryType';
import type {APIResponseStructureType, APIResponseType} from 'src/util/types';

export default class QueryMapping {
  validate: (res: APIResponseStructureType) => *;
  constructor(validateFun: any) {
    this.validate = validateFun;
  }
  submitApplicationReq(req: SubmitApplicatonReqType) {
    const declaration = emkanDeclaration(req);
    return {
      nid: req.nid,
      OTP: req.OTP,
      otpToken: req.otpToken,
      declaration: declaration,
    };
  }
  submitApplicationRes(
    res: APIResponseStructureType,
  ): APIResponseType & {body: SubmitApplicatonResType} {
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
      body: {
        ...body,
      },
    };
  }
}
