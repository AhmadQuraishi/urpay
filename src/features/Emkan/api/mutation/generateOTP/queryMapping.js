//@flow

import type {GenerateOTPReqType, GenerateOTPResType} from './quryType';
import type {APIResponseStructureType, APIResponseType} from 'src/util/types';
export default class QueryMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  generateOTPReq(req: GenerateOTPReqType) {
    return {
      nid: req.nid,
    };
  }
  generateOTPRes(
    res: APIResponseStructureType,
  ): APIResponseType & {body: GenerateOTPResType} {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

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
      OTPToken: httpHeader.otpToken,
    };
  }
}
