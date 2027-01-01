//@flow

import type {APIResponseType} from 'src/util/types';
import type {GetDeclarationResType, GetDeclarationReqType} from './quryType';
export default class QueryMapping {
  validate: (res: APIResponseStructureType) => *;
  constructor(validateFun: any) {
    this.validate = validateFun;
  }
  getDeclarationReq(req: GetDeclarationReqType) {
    return {};
  }

  getDeclarationRes(
    res: APIResponseStructureType,
  ): {body: GetDeclarationResType | null} & APIResponseType {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);
    if (!body?.eligible) {
      return {
        withError: true,
        errorCode: validate ?? 'emkan.errors.ineligible',
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        nid: body.nid,
        ...body.emkanDeclaration,
      },
    };
  }
}
