import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  enrollmentReqType,
  enrollmentResType,
  getLoyaltyRewardPointResType,
  loyaltyDetailsRes,
  loyaltyInternalEnrollmentReqType,
  loyaltyInternalEnrollmentResType,
} from './loyalty.types';
import {
  getLoyaltyRewardPointReqType,
  loyaltyDetailsResType,
} from './loyalty.types';

class LoyaltyMapping {
  validate: (res: APIResponseStructureType) => *;
  constructor(validateFun: any) {
    this.validate = validateFun;
  }
  loyaltyEnrollmentReq(req: enrollmentReqType): any {
    return {
      termsAndConditions: req.termsAndConditions,
      loyaltyEmail: req.loyaltyEmail,
    };
  }
  loyaltyEnrollmentRes(res: any): {body: enrollmentResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
  //  Details mapping
  loyaltyDetailsReq(req: {}) {
    return {};
  }

  loyaltyDetailsRes(res: any): {body: loyaltyDetailsResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
  loyaltyInternalEnrollmentReq(req: loyaltyInternalEnrollmentReqType): any {
    return {
      identifierNo: req.identifierNo,
      identifierType: req.identifierType,
      firstNameEn: req.firstNameEn,
      lastNameEn: req.lastNameEn,
      firstNameAr: req.firstNameAr,
      lastNameAr: req.lastNameAr,
      birthDate: req.birthDate,
      nationality: req.nationality,
      gender: req.gender,
      title: req.title,
      mobileNumber: req.mobileNumber,
      email: req.email,
      address: {
        street: req.address.street,
        houseNo: req.address.houseNo,
        apartmentNo: req.address.apartmentNo,
        postalCode: req.address.postalCode,
        city: req.address.city,
        country: req.address.country,
        region: req.address.region,
      },
      termsAndConditions: req.termsAndConditions,
    };
  }
  loyaltyInternalEnrollmentRes(
    res: any,
  ): {body: loyaltyInternalEnrollmentResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  getLoyaltyRewardPointReq(req: getLoyaltyRewardPointReqType): any {
    return {
      ARGId: req.ARGId,
    };
  }
  getLoyaltyRewardPointRes(res: any): {
    body: getLoyaltyRewardPointResType & APIResponseType,
  } {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
}

export default LoyaltyMapping;
