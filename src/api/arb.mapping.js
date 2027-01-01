// @flow
import _ from 'lodash';
import type {APIResponseType} from '../util/types';
import {GetARBCustomerReqType} from './arb.types';
import type {GetARBCustomerResType} from './arb.types';

class ARBMapping {
  validate: (req: Object) => *;

  constructor(validateFun) {
    this.validate = validateFun;
  }

  GetARBCustomerRes(res): {body: GetARBCustomerResType} & APIResponseType {
    const body = res.body;
    const headers = res.header;
    const validate = this.validate(headers);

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
        IDNumber: body.IDNumber,
        IDType: body.IDType,
      },
    };
  }

  GetARBCustomerReq(req: GetARBCustomerReqType): * {
    return {
      mobileNumber: req.mobileNumber,
    };
  }
}

export default ARBMapping;
