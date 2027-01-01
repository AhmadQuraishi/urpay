import type {APIResponseType} from '../util/types';
// import the mapping and the types
import {} from './loyalty.types';

export interface LoyaltyInterface {
  enrollmentUser(
    req: enrollmentReqType,
  ): Promise<{body: enrollmentReqType} & APIResponseType>;
  loyaltyDetails(
    req: loyaltyDetailsReq,
  ): Promise<{body: loyaltyDetailsResType} & APIResponseType>;
  loyaltyInternalEnrollment(
    req: loyaltyInternalEnrollmentReqType,
  ): Promise<{body: loyaltyInternalEnrollmentResType} & APIResponseType>;
  getLoyaltyRewardPoint(
    req: getLoyaltyRewardPointReqType,
  ): Promise<{body: getLoyaltyRewardPointResType} & APIResponseType>;
}

// enrollment Types
export type enrollmentReqType = {
  termsAndConditions: 'Y',
  loyaltyEmail: string,
};

export type enrollmentResType = {
  argId: string,
  loyaltyMobileNumber: string,
  availableBalance: number,
  expiredPoints: number,
  redeemedPoints: number,
  expiryPeriod: number,
  nextExpiryDate: string,
  nextExpiringPoints: number,
};

// Loyalty details type
export type loyaltyDetailsReq = {};

export type loyaltyDetailsResType = {
  argId: string,
  loyaltyDetailsExist: boolean,
  loyaltyMobileNumber: string,
  availableBalance: number,
  expiredPoints: number,
  redeemedPoints: number,
  expiryPeriod: number,
  nextExpiryDate: string,
  nextExpiringPoints: number,
};
// Internal Enrollment
export type loyaltyInternalEnrollmentReqType = {
  identifierNo: string,
  identifierType: string,
  firstNameEn: string,
  lastNameEn: string,
  firstNameAr: string,
  lastNameAr: string,
  birthDate: string,
  nationality: string,
  gender: string,
  title: string,
  mobileNumber: string,
  email: string,
  address: Address,
  termsAndConditions: string,
};

type Address = {
  street: string,
  houseNo: string,
  apartmentNo: string,
  postalCode: string,
  city: string,
  country: string,
  region: string,
};

export type loyaltyInternalEnrollmentResType = {
  argId: string,
};

// Get Mokafaa or Loyalty reward point type
export type getLoyaltyRewardPointReqType = {
  ARGId: string,
};

export type getLoyaltyRewardPointResType = {
  availableBalance: number,
  expiredPoints: number,
  redeemedPoints: number,
  expiryPeriod: number,
  nextExpiryDate: string,
  nextExpiringPoints: number,
  userId: string,
};
