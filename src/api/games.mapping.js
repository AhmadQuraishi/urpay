// @flow
import {
  APIResponseStructureType,
  APIResponseType,
  GenerateVoucherReq,
  GetEligibilityReq,
  UpdateRewardStatusReq,
} from 'src/api/games.types';
import moment from 'moment';

class GamesMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  generateVoucherReq(req: GenerateVoucherReq) {
    return {
      ...req,
      transactionDate: moment(new Date())
        .locale('en')
        .format('YYYY-MM-DDTHH:mm:ss'),
    };
  }

  getEligibilityReq(req: GetEligibilityReq) {
    return {
      ...req,
      transactionDate: moment(new Date())
        .locale('en')
        .format('YYYY-MM-DDTHH:mm:ss'),
    };
  }

  updateRewardReq(req: UpdateRewardStatusReq) {
    return {
      ...req,
    };
  }

  generateVoucherRes(res: any): {body: any | null} & APIResponseType {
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
      body: body,
    };
  }

  getEligibilityRes(res: any): {body: any | null} & APIResponseType {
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
      body: body,
    };
  }

  updateRewardStatusRes(res: any): {body: any | null} & APIResponseType {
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
      body: body,
    };
  }
}

export default GamesMapping;
