//@flow
import type {EmkanApplication} from '../../APIType';

export type GetApplicationsReqType = {
  applicationStatus: 'SDC' | 'APC' | 'REJ',
};

export type GetApplicationsResType = {
  canSubmitNewApplication: boolean,
  applications: [EmkanApplication],
};
