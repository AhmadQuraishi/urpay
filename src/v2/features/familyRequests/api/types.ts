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

export type FamilyRequestAction = 'APPROVE' | 'CANCEL' | 'REJECT';

export type RequesterPOI = {
  poiType: string;
  poiNumber: string;
};

export type FamilyRequestItem = {
  createDateTime: string;
  id: string;
  lastUpdateDateTime: string;
  lastUpdateReason: string;
  lastUpdateReasonCode?: string;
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
  requestType?: FamilyRequestType;
  status?: FamilyRequestStatus;
  statusCategory?: FamilyRequestStatusCategory;
  invalidateCache?: boolean;
};

export type GetFamilyRequestsRes = {
  withError?: boolean;
  errorCode?: string;
  familyRequests: FamilyRequestItem[];
  familyRequestsCount: number;
};

export type GetFamilyRequestDetailsReq = {
  familyRequestId: string;
  invalidateCache?: boolean;
};

export type FamilyRequestDetail = {
  profilePicture: string;
  statusCategory: FamilyRequestStatusCategory;
  createDateTime: string;
  id: string;
  lastUpdateDateTime: string;
  lastUpdateReason: string;
  requesterPOI?: RequesterPOI;
  mobileNumber: string;
  requesterFirstNameAr: string;
  requesterFirstNameEn: string;
  status: FamilyRequestStatus;
  type: FamilyRequestType;
};

export type GetFamilyRequestDetailsRes = {
  withError?: boolean;
  errorCode?: string;
  familyRequest: FamilyRequestDetail;
};

export type UpdateFamilyRequestReq = {
  familyRequestId: string;
  action: FamilyRequestAction;
  reason?: string;
  reasonCode?: string;
  familyMemberDateOfBirth?: string;
  invalidateCache?: boolean;
};

export type UpdateFamilyRequestRes = {
  withError?: boolean;
  errorCode?: string;
  status?: 'UNVERIFIED' | 'VERIFIED';
  familyMemberConsumerId?: string;
};

export type UpdateFamilyMemberKYCReq = {
  familyMemberConsumerId: string;
  additionalIncomeSource?:
    | 'SALARY'
    | 'ANCESTRAL'
    | 'REAL ESTATE'
    | 'INVESTMENT RETURNS'
    | 'RENTAL INCOME'
    | 'OTHER';
  basicIncomeSource: string;
  email?: string;
  employer?: string;
  employmentStatus: string;
  incomeRange: string;
  isPoliticallyRelated: boolean;
  jobCategory?: string;
};

export type UpdateFamilyMemberKYCRes = {
  withError?: boolean;
  errorCode?: string;
  newConsumerStatus?: 'ACTIVE' | 'INACTIVE';
  oldConsumerStatus?: 'DISABLED' | 'ENABLED';
};

export type CreateFamilyRequestReq = {
  familyMemberFirstNameAr: string;
  familyMemberFirstNameEn: string;
  familyRequestType: FamilyRequestType;
  receiverMobileNumber: string;
  familyMemberNewMobileNumber: string;
  receiverPoiNumber?: string;
  receiverPoiType?: string;
  requesterConsumerId: string;
};

export type CreateARBFamilyRequestReq = {
  familyMemberNickName: string;
  newFamilyMemberMobileNumber?: string;
  targetMobileNumber: string;
  requestType:
    | 'EXTERNAL_CHANGE_MOBILE'
    | 'DELINK_FROM_EXTERNAL_FAMILY'
    | 'LINK_TO_EXTERNAL_FAMILY';
  familyHeadPoi: {
    poiNumber: string;
    poiType: 'IQA' | 'NAT';
  };
};

export type CreateFamilyRequestRes = {
  withError?: boolean;
  errorCode?: string;
  requestId?: string;
};
