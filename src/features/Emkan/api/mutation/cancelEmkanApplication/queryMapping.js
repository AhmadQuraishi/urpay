//@flow

import type {
  CancelEmkanApplicationReqType,
  CancelEmkanApplicationResType,
} from './quryType';
import type {APIResponseStructureType, APIResponseType} from 'src/util/types';

export default class QueryMapping {
  cancelEmkanApplicationReq(req: CancelEmkanApplicationReqType) {
    return {
      applicationId: req.applicationId,
      comment: req.comment,
    };
  }
  cancelEmkanApplicationRes(
    res: APIResponseStructureType,
  ): {body: CancelEmkanApplicationResType | null} & APIResponseType {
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
