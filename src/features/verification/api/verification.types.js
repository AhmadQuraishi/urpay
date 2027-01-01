// @flow

import type {APIResponseType} from '../../../types/utils/index.ts';

export interface GetNafathRequestStatusType {
  initiateMobileChange(
    req: GetNafathRequestStatusTypeReqType
  ): Promise<{body: GetNafathRequestStatusTypeResType} & APIResponseType>;
}

export type GetNafathRequestStatusTypeReqType = {
  nafathRequestId: string,
};

export type GetNafathRequestStatusTypeResType = {
  nafathRequestErrorCode: string,
  nafathRequestStatus:
    | 'COMPLETED'
    | 'CORE_CONFIRMATION_FAILED'
    | 'CORE_MOBILE_CHANGE_FAILED'
    | 'EXPIRED'
    | 'IN_PROGRESS'
    | 'REJECTED'
    | 'TRANSFORMATION_VERIFICATION_FAILED',
};

export type HeaderType = {
  requestId: string,
  status: StatusType,
};

export type StatusType = {
  code: string,
  description: string,
};
