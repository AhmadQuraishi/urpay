//@flow

import type {CreateCustomerReqType, CreateCustomerResType} from './quryType';
import type {APIResponseType} from 'src/util/types';
import {EmkanDeclaration} from '../../query/getDeclaration/quryType';
export default class QueryMapping {
  createCustomerReq(req: CreateCustomerReqType) {
    return {
      email: req?.email,
      purpose: req?.purpose,
    };
  }

  createCustomerRes(
    res: CreateCustomerResType,
  ): {body: EmkanDeclaration | null} & APIResponseType {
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
      body: {
        ...res.emkanDeclaration,
      },
    };
  }
}
