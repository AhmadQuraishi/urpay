//@flow

import type {APIResponseType} from 'src/util/types';
import {GetApplicationsResType, GetApplicationsReqType} from './quryType';
class QueryMapping {
  getApplicationsReq(req: GetApplicationsReqType) {
    return {
      applicationStatus: req?.applicationStatus,
    };
  }
  getApplicationsRes(
    res: GetApplicationsResType,
  ): {body: GetApplicationsResType | null} & APIResponseType {
    const validate = null;
    const body = res.body;
    console.log('res::::::::\n', res);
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
        applications: body.applications,
        canSubmitNewApplication: body.canSubmitNewApplication,
      },
    };
  }
}
export default QueryMapping;
