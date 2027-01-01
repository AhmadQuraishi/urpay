//@flow

import type {
  ConfirmEmkanApplicationReqType,
  ConfirmEmkanApplicationResType,
} from './quryType';
import type {APIResponseStructureType, APIResponseType} from 'src/util/types';
export default class QueryMapping {
  confirmEmkanApplicationReq(req: ConfirmEmkanApplicationReqType) {
    return {
      ...req,
    };
  }
  confirmEmkanApplicationRes(
    res: APIResponseStructureType,
  ): {body: ConfirmEmkanApplicationResType | null} & APIResponseType {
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
      body: {
        ...body,
      },
    };
  }
}
