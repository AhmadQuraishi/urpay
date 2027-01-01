//@flow

import type {GetDocumentsReqType, GetDocumentsResType} from './quryType';
import type {APIResponseStructureType, APIResponseType} from 'src/util/types';
export default class QueryMapping {
  validate: (res: APIResponseStructureType) => *;
  constructor(validateFun: any) {
    this.validate = validateFun;
  }
  getDocumentsReq(req: GetDocumentsReqType) {
    return {
      applicationId: req?.applicationId,
    };
  }
  getDocumentsRes(
    res: APIResponseStructureType,
  ): {body: GetDocumentsResType | null} & APIResponseType {
    const header = res.header;
    const body = res.body;
    const validate = this?.validate(header);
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
        documents: body.documents,
      },
    };
  }
}
