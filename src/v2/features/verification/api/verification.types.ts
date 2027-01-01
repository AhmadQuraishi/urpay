// API Response Types
export interface IGetNafathRequestStatusTypeResType {
  nafathRequestErrorCode: string;
  nafathRequestStatus:
    | 'COMPLETED'
    | 'CORE_CONFIRMATION_FAILED'
    | 'CORE_MOBILE_CHANGE_FAILED'
    | 'EXPIRED'
    | 'IN_PROGRESS'
    | 'REJECTED'
    | 'TRANSFORMATION_VERIFICATION_FAILED';
}

// API Request Types
export interface IGetNafathRequestStatusTypeReqType {
  nafathRequestId: string;
}

// API Interface
export interface IGetNafathRequestStatusType {
  initiateMobileChange(
    req: IGetNafathRequestStatusTypeReqType
  ): Promise<{body: IGetNafathRequestStatusTypeResType} & APIResponseType>;
}

// Header Types
export interface IHeaderType {
  requestId: string;
  status: IStatusType;
}

export interface IStatusType {
  code: string;
  description: string;
}

// Import types from utils
import type {APIResponseType} from '../../../../types/utils/index';
