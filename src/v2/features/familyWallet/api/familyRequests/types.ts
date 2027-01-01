export type FamilyRequestType =
  | 'LINK_TO_FAMILY'
  | 'ADD_MEMBER'
  | 'DELINK_FROM_FAMILY'
  | 'LINK_TO_ARB_FAMILY'
  | 'MOBILE_CHANGE'
  | 'LINK_TO_EXTERNAL_FAMILY'
  | 'EXTERNAL_CHANGE_MOBILE'
  | 'DELINK_FROM_EXTERNAL_FAMILY';

export type FamilyRequestStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'CANCELLED'
  | 'VERIFIED'
  | 'UNVERIFIED';

export type FamilyRequestStatusCategory = 'PENDING' | 'CLOSED';

export type FamilyRequestItem = {
  createDateTime: string;
  id: string;
  lastUpdateDateTime: string;
  lastUpdateReason: string;
  mobileNumber: string;
  requesterFirstNameAr: string;
  requesterFirstNameEn: string;
  status: FamilyRequestStatus;
  type: FamilyRequestType;
  statusCategory: FamilyRequestStatusCategory;
  profilePicture: string;
};

export type GetFamilyRequestsReq = {
  requestUserRole: 'RECEIVER' | 'REQUESTER';
  limit: number;
  offset: number;
  statusCategory?: FamilyRequestStatusCategory;
  invalidateCache?: boolean;
};

export type GetFamilyRequestsRes = {
  withError?: boolean;
  errorCode?: string;
  familyRequests: FamilyRequestItem[];
  familyRequestsCount: number;
};

export type UpdateFamilyRequestReq = {
  familyRequestId: string;
  action: 'APPROVE' | 'CANCEL' | 'REJECT';
  reason?: string;
  reasonCode?: string;
  familyMemberDateOfBirth?: string;
};

export type UpdateFamilyRequestRes = {
  withError?: boolean;
  errorCode?: string;
  status?: 'UNVERIFIED' | 'VERIFIED';
  familyMemberConsumerId?: string;
};

export type UpdateFamilyMemberKYCReq = {
  familyMemberConsumerId: string;
  employmentStatus: string;
  basicIncomeSource: string;
  incomeRange: string;
  isPoliticallyRelated: boolean;
};

export type UpdateFamilyMemberKYCRes = {
  withError?: boolean;
  errorCode?: string;
  newConsumerStatus?: string;
  oldConsumerStatus?: string;
};
