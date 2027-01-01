import type {
  APIResponseStructureType,
  APIResponseType,
  ResponseWrapper,
} from '../../../../types/utils/index';
import type {
  IGetNafathRequestStatusType,
  IGetNafathRequestStatusTypeReqType,
  IGetNafathRequestStatusTypeResType,
} from './verification.types';

class VerificationMapping {
  validate: (res: APIResponseStructureType) => string;

  constructor(validateFun: (res: APIResponseStructureType) => string) {
    this.validate = validateFun;
  }

  getNafathRequestStatusRes(
    res: any
  ): ResponseWrapper<IGetNafathRequestStatusTypeResType | null> {
    const header = res.header;
    const body = res.body as IGetNafathRequestStatusTypeResType;
    const validate = this.validate(header as APIResponseStructureType);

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
