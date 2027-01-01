//@flow

import type {SetDeclarationReqType, SetDeclarationResType} from './quryType';
import _ from 'lodash';
import moment from 'moment/moment';
import type {APIResponseType} from 'src/util/types';
import {emkanDeclaration} from 'src/features/Emkan/api/utils';

export default class QueryMapping {
  validate: (res: APIResponseStructureType) => *;
  constructor(validateFun: any) {
    this.validate = validateFun;
  }
  getSetDeclarationRes(res: SetDeclarationResType): APIResponseType {
    const validate = null;

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: res.body,
    };
  }
  getSetDeclarationReq(req: SetDeclarationReqType) {
    const declaration = emkanDeclaration(req);
    return {
      declaration: declaration,
    };
  }
}
