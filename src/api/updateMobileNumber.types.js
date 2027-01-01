// @flow
import type {APIResponseType} from '../util/types';

export interface UpdateMobileNumberInterface {
  initiateMobileChange(
    req: InitiateMobileChangeRequestType
  ): Promise<{body: InitiateMobileChangeResponseType} & APIResponseType>;
}

export type InitiateMobileChangeRequestType = {
  newMobileNumber: string,
  poi: POIType,
};

export type POIType = {
  poiNumber: string,
  poiType: 'IQA' | 'NAT' | 'BOR',
};

export type InitiateMobileChangeResponseType = {
  otpReference: string,
  isTahakookVerified: boolean,
  verificationMethod: 'NAFATH' | 'ABSHER',
  nafath: {
    transId: string,
    random: number,
  },
};

export type HeaderType = {
  requestId: string,
  status: StatusType,
};

export type StatusType = {
  code: string,
  description: string,
};
