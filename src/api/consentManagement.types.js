// @flow

import type {APIResponseType} from '../util/types';

export interface ConsentManagementInterface {
  inquireConsents(
    req: RetrieveConsentsRequestType
  ): Promise<{body: RetrieveConsentsResType} & APIResponseType>;

  createConsumerConsent(
    req: CreateConsentsRequestType
  ): Promise<{body: CreateConsentsResType} & APIResponseType>;
}

export type RetrieveConsentsRequestType = {
  PoiNumber: string,
  poiType: 'NAT' | 'IQA',
  isConsentGranted?: 'Y' | 'N',
  policyId: 'pv_UrPay' | 'tnc_UrPay',
};

export type CreateConsentObjectType = {
  policyId: 'pv_UrPay' | 'tnc_UrPay',
  isConsentGranted: 'Y' | 'N',
  consentDate: string,
};
export type CreateConsentsRequestType = {
  poiType: 'NAT' | 'IQA',
  consents: Array<CreateConsentObjectType>,
};

export type RetrieveConsentsResType = {
  header: HeaderType,
  body: ConsumerConsentsBody,
};

export type ConsumerConsentsBody = {
  consents: Array<ConsentObject> | null, // Array of consent objects
};

export type ConsentObject = {
  poi: string,
  isConsentGranted: 'Y' | 'N',
  policyId: 'pv_UrPay' | 'tnc_UrPay',
  policyURL: string,
  policyVersion: string,
  effectiveStartDate: string,
  effectiveEndDate: string,
  retentionStartDate: string,
  retentionEndDate: string,
  consentDate: string,
};

export type CreateConsentsResType = {
  header: HeaderType,
  body: {
    consent: string, // Expected consent response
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
