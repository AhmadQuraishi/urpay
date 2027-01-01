// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  GenerateIBANLetterRequestReqType,
  GenerateIBANLetterRequestResType,
} from './IBANLetter.types';

class IBANLetterMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  generateIBANLetterRequestReq(req: GenerateIBANLetterRequestReqType) {
    return {
      walletNumber: req.walletNumber,
    };
  }

  generateIBANLetterRequestRes(
    res: any,
  ): {body: GenerateIBANLetterRequestResType} & APIResponseType {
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
      body: {
        ibanLetter: body.ibanLetter,
      },
    };
  }
}

export default IBANLetterMapping;
