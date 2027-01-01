// Request/response types for the registrationThroughParent API layer.
// Mirrors the legacy payloads used in
//   src/features/authentication/auth.registration.throughParent/index.js
// and ../../../api/family.types (CreateFamilyRequestReqType / CreateARBFamilyRequestReqType).

/** Payload for a standard UrPay family link request. */
export type CreateFamilyRequestReq = {
  familyMemberFirstNameEn: string;
  familyMemberFirstNameAr: string;
  familyMemberNewMobileNumber: string;
  familyRequestType: 'LINK_TO_FAMILY';
  receiverMobileNumber: string;
  requesterConsumerId: string;
  receiverPoiNumber?: string;
  receiverPoiType?: string;
};

/** Payload for an ARB (external family) link request. */
export type CreateARBFamilyRequestReq = {
  familyMemberNickName: string;
  targetMobileNumber: string;
  requestType: 'LINK_TO_EXTERNAL_FAMILY';
  familyHeadPoi: {
    poiNumber: string;
    poiType: string;
  };
};

export type CreateFamilyRequestRes = {
  withError?: boolean;
  errorCode?: string;
  body?: any;
};

/** Response from the contacts filter lookup used to detect UrPay parents. */
export type ConsumerContactsFilterRes = {
  withError?: boolean;
  errorCode?: string;
  body: {
    activeMobileContacts: Array<{mobileNumber: string; [key: string]: any}>;
  };
};

/** Response from the ARB customer lookup. */
export type GetARBCustomerRes = {
  withError?: boolean;
  errorCode?: string;
  body: {
    IDNumber: string;
    IDType: string;
  };
};

export type GenerateOTPRes = {
  withError?: boolean;
  errorCode?: string;
  body: {
    OTPToken: string;
  };
};

/** Normalized result of the parent lookup step. */
export type ParentLookupResult = {
  isUrPayParent: boolean;
  isARB: boolean;
  parentNationalID: string;
  parentPoiType: string;
};
