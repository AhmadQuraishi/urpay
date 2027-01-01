//@flow

import type {APIResponseStructureType, APIResponseType} from 'src/util/types';
import type {
  UploadEmkanDocumentReqType,
  UploadEmkanDocumentResType,
} from './quryType';
export default class QueryMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }
  uploadEmkanDocumentReq(req: UploadEmkanDocumentReqType) {
    return {
      applicationId: req?.applicationId,
      docId: req?.docId,
      document: req?.document,
      fileExtension: req?.fileExtension,
      fileName: req?.fileName,
    };
  }
  uploadEmkanDocumentRes(
    res: APIResponseStructureType,
  ): APIResponseType & {body: UploadEmkanDocumentResType} {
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
