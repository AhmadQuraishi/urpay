//@flow

import type {EmkanDeclaration} from '../../query/getDeclaration/quryType';

export type SubmitApplicatonReqType = {
  nid: string,
  OTP: string,
  declaration: EmkanDeclaration,
  otpToken: string,
};
export type SubmitApplicatonResType = {
  applicationId: string,
};
