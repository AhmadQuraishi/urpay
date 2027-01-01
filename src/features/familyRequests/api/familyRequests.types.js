//@flow

import getTestId from 'urpay/utils/getTestId';
import type {APIResponseType} from '../../../util/types';

export interface FamilyInterface {
  createFamilyRequest(
    req: CreateFamilyRequestReqType
  ): Promise<{body: CreateFamilyRequestResType} & APIResponseType>;

  getFamilyRequests(
    req: GetFamilyRequestsReqType
  ): Promise<{body: GetFamilyRequestsResType} & APIResponseType>;

  updateFamilyMemberKYC(
    req: UpdateFamilyMemberKYCReqType
  ): Promise<{body: UpdateFamilyMemberKYCResType} & APIResponseType>;

  updateFamilyRequest(
    req: UpdateFamilyRequestReqType
  ): Promise<{body: UpdateFamilyRequestResType} & APIResponseType>;

  createARBFamilyRequest(
    req: CreateARBFamilyRequestReqType
  ): Promise<{body: CreateFamilyRequestResType} & APIResponseType>;
}

export type UpdateFamilyMemberKYCResType = {
  newConsumerStatus: 'ACTIVE' | 'INACTIVE',
  oldConsumerStatus: 'DISABLED' | 'ENABLED',
};

export type UpdateFamilyMemberKYCReqType = {
  familyMemberConsumerId: '25512',
  additionalIncomeSource:
    | 'SALARY'
    | 'ANCESTRAL'
    | 'REAL ESTATE'
    | 'INVESTMENT RETURNS'
    | 'RENTAL INCOME'
    | 'OTHER',
  basicIncomeSource: 'SALARY',
  email: string,
  employer: string,
  employmentStatus: string,
  incomeRange: '1' | '2' | '3' | '4' | '5',
  isPoliticallyRelated: boolean,
  jobCategory: string,
};

export type CreateVerifyMobileFamilyReqType = {
  poiNumber: string,
  poiType: string,
  familyMemberNewMobileNumber: string,
  passCode: string,
};
export type CreateVerifyMobileFamilyResType = {
  requestId: string,
};

export type CreateFamilyRequestReqType = {
  familyMemberFirstNameAr: string,
  familyMemberFirstNameEn: string,
  familyRequestType: FamilyRequestType,
  receiverMobileNumber: string,
  familyMemberNewMobileNumber: string,
  receiverPoiNumber?: string,
  receiverPoiType?: string,
  requesterConsumerId: string,
};

export type CreateARBFamilyRequestReqType = {
  familyMemberNickName: string,
  newFamilyMemberMobileNumber?: string,
  targetMobileNumber: string,
  requestType:
    | 'EXTERNAL_CHANGE_MOBILE'
    | 'DELINK_FROM_EXTERNAL_FAMILY'
    | 'LINK_TO_EXTERNAL_FAMILY',
  familyHeadPoi: {
    poiNumber: string,
    poiType: 'IQA' | 'NAT',
  },
};

export type CreateFamilyRequestResType = {
  requestId: string,
};

export type GetFamilyRequestsReqType = {
  requestUserRole: 'RECEIVER' | 'REQUESTER',
  limit: number,
  offset: number,
  requestType: FamilyRequestType,
  status:
    | 'APPROVED'
    | 'CANCELLED'
    | 'PENDING'
    | 'REJECTED'
    | 'UNVERIFIED'
    | 'VERIFIED',
  invalidateCache?: boolean,
  statusCategory: 'CLOSED' | 'PENDING',
};

export type GetFamilyRequestsResType = {
  familyRequests: GetFamilyRequestItemType[],
  familyRequestsCount: number,
};

export type GetFamilyRequestItemType = {
  createDateTime: string,
  id: string,
  lastUpdateDateTime: string,
  lastUpdateReason: string,
  lastUpdateReasonCode?: string,
  mobileNumber: string,
  requesterFirstNameAr: string,
  requesterFirstNameEn: string,
  status:
    | 'PENDING'
    | 'APPROVED'
    | 'REJECTED'
    | 'CANCELLED'
    | 'VERIFIED'
    | 'UNVERIFIED',
  type: FamilyRequestType,
};

export type UpdateFamilyRequestReqType = {
  familyRequestId: string,
  action: 'APPROVE' | 'CANCEL' | 'REJECT',
  reason: string,
  reasonCode: string,
  familyMemberDateOfBirth: string,
  invalidateCache?: boolean,
};

export type UpdateFamilyRequestResType = {
  status: 'UNVERIFIED' | 'VERIFIED',
  familyMemberConsumerId: string,
};

export type FamilyRequestType =
  | 'LINK_TO_FAMILY'
  | 'ADD_MEMBER'
  | 'DELINK_FROM_FAMILY'
  | 'LINK_TO_ARB_FAMILY'
  | 'MOBILE_CHANGE'
  | 'LINK_TO_EXTERNAL_FAMILY'
  | 'EXTERNAL_CHANGE_MOBILE'
  | 'DELINK_FROM_EXTERNAL_FAMILY';

export type GetFamilyRequestDetailsResType = {
  profilePicture: string,
  statusCategory: string,
  createDateTime: string,
  id: string,
  lastUpdateDateTime: string,
  lastUpdateReason: string,
  requesterPOI: {
    poiType: string,
    poiNumber: string,
  },
  mobileNumber: string,
  requesterFirstNameAr: string,
  requesterFirstNameEn: string,
  status:
    | 'PENDING'
    | 'APPROVED'
    | 'REJECTED'
    | 'CANCELLED'
    | 'VERIFIED'
    | 'UNVERIFIED',
  type: FamilyRequestType,
};
