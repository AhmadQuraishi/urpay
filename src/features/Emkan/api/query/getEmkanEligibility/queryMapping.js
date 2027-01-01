// @flow
import type {
  APIResponseStructureType,
  APIResponseType,
} from 'urpay/utils/types';
class QueryMapping {
  validate: (res: APIResponseStructureType) => *;
  constructor(validateFun: any) {
    this.validate = validateFun;
  }
  getEmkanEligibilityReq(req: GetEmkanEligibilityReqType) {
    return {};
  }
  getEmkanEligibilityRes(
    res: APIResponseStructureType,
  ): {body: GetEmkanEligibilityResType | null} & APIResponseType {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate ?? 'emkan.errors.ineligible',
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        eligibilityStatus: body?.eligibilityStatus,
      },
    };
  }
}
export default QueryMapping;
