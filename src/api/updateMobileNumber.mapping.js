// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  InitiateMobileChangeRequestType,
  InitiateMobileChangeResponseType,
} from './updateMobileNumber.types';

class UpdateMobileNumberMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  initiateMobileChangeReq(req: InitiateMobileChangeRequestType) {
    return {
      newMobileNumber: req.newMobileNumber,
      poi: {
        poiNumber: req.poiNumber,
        poiType: req.poiType,
      },
    };
  }

  initiateMobileChangeRes(
    res: APIResponseStructureType
  ): {body: InitiateMobileChangeResponseType | null} & APIResponseType {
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

    return {
      withError: false,
      header,
      body: {
        otpReference: body?.otpReference,
        isTahakookVerified: body?.isTahakookVerified,
        verificationMethod: body?.verificationMethod,
        nafath: body?.nafath || {},
      },
    };
  }
}

export default UpdateMobileNumberMapping;
