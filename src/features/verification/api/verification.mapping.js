// @flow
import type {
  APIResponseStructureType,
  APIResponseType,
  ResponseWrapper,
} from '../../../types/utils/index.ts';
import type {
  GetNafathRequestStatusType,
  GetNafathRequestStatusTypeReqType,
  GetNafathRequestStatusTypeResType,
} from './verification.types';

class VerificationMapping {
  validate: (res: APIResponseStructureType) => string;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getNafathRequestStatusRes(
    res: APIResponseStructureType
  ): ResponseWrapper<GetNafathRequestStatusTypeResType | null> {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {withError: false, body};
  }
}

export default VerificationMapping;
