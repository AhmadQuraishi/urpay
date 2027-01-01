//@flow

import getTestId from 'urpay/utils/getTestId';
import type {
  APIResponseStructureType,
  APIResponseType,
} from '../../../util/types';
import type {
  CreateARBFamilyRequestReqType,
  CreateFamilyRequestReqType,
  CreateFamilyRequestResType,
  GetFamilyRequestDetailsResType,
  GetFamilyRequestItemType,
  GetFamilyRequestsReqType,
  GetFamilyRequestsResType,
  UpdateFamilyMemberKYCReqType,
  UpdateFamilyMemberKYCResType,
  UpdateFamilyRequestReqType,
  UpdateFamilyRequestResType,
} from './familyRequests.types';

class FamilyMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  createFamilyRequestReq(
    req: CreateFamilyRequestReqType
  ): CreateFamilyRequestReqType {
    const data: CreateFamilyRequestReqType = {
      familyMemberFirstNameAr: req.familyMemberFirstNameAr,
      familyMemberFirstNameEn: req.familyMemberFirstNameEn,
      familyRequestType: req.familyRequestType,
      familyMemberNewMobileNumber: req.familyMemberNewMobileNumber,
      receiverMobileNumber: req.receiverMobileNumber,
      requesterConsumerId: req.requesterConsumerId,
    };
    if (req.receiverPoiNumber) {
      data.receiverPoiNumber = req.receiverPoiNumber;
      data.receiverPoiType = req.receiverPoiType;
    }
    return data;
  }

  createARBFamilyRequestReq(
    req: CreateARBFamilyRequestReqType
  ): CreateARBFamilyRequestReqType {
    const data: CreateARBFamilyRequestReqType = {
      familyMemberNickName: req.familyMemberNickName,
      newFamilyMemberMobileNumber: req.newFamilyMemberMobileNumber,
      targetMobileNumber: req.targetMobileNumber,
      familyHeadPoi: req.familyHeadPoi,
      requestType: req.requestType,
    };
    return data;
  }

  updateFamilyMemberKYCReq(
    req: UpdateFamilyMemberKYCReqType
  ): UpdateFamilyMemberKYCReqType {
    return {
      familyMemberConsumerId: req.familyMemberConsumerId,
      additionalIncomeSource: req.additionalIncomeSource,
      basicIncomeSource: req.basicIncomeSource,
      email: req.email,
      employer: req.employer,
      employmentStatus: req.employmentStatus,
      incomeRange: req.incomeRange,
      isPoliticallyRelated: req.isPoliticallyRelated,
      jobCategory: req.jobCategory,
    };
  }

  updateFamilyMemberKYCRes(
    res: any
  ): UpdateFamilyMemberKYCResType & APIResponseType {
    const header = res.header;
    const body: UpdateFamilyMemberKYCResType = res.body;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      newConsumerStatus: body.newConsumerStatus,
      oldConsumerStatus: body.oldConsumerStatus,
    };
  }

  createFamilyRequestRes(
    res: any
  ): CreateFamilyRequestResType | APIResponseType {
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
      requestId: header.requestId,
    };
  }

  getFamilyRequestsReq(
    req: GetFamilyRequestsReqType
  ): GetFamilyRequestsReqType {
    return {
      requestUserRole: req.requestUserRole,
      limit: req.limit,
      offset: req.offset,
      requestType: req.requestType,
      status: req.status,
      statusCategory: req.statusCategory,
      invalidateCache: req.invalidateCache,
    };
  }

  getFamilyRequestsRes(
    res: GetFamilyRequestsResType
  ): GetFamilyRequestsResType {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      familyRequests: body.familyRequests.map(
        (element: GetFamilyRequestItemType) => ({
          createDateTime: element.createDateTime,
          id: element.id,
          lastUpdateDateTime: element.lastUpdateDateTime,
          lastUpdateReason: element.lastUpdateReason,
          lastUpdateReasonCode: element.lastUpdateReasonCode,
          mobileNumber: element.mobileNumber,
          requesterFirstNameAr: element.requesterFirstNameAr,
          requesterFirstNameEn: element.requesterFirstNameEn,
          status: element.status,
          type: element.type,
          statusCategory: element.statusCategory,
          profilePicture: element.profilePicture,
        })
      ),
      familyRequestsCount: body.familyRequestsCount,
    };
  }

  updateFamilyRequestReq(req: UpdateFamilyRequestReqType): any {
    return {
      action: req.action,
      reason: req.reason,
      reasonCode: req.reasonCode,
      familyMemberDateOfBirth: req.familyMemberDateOfBirth,
    };
  }

  updateFamilyRequestRes(
    res: any
  ): {body: UpdateFamilyRequestResType} & APIResponseType {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      familyMemberConsumerId: body?.familyMemberConsumerId,
    };
  }

  getFamilyRequestsDetailsRes(
    res: any
  ): GetFamilyRequestDetailsResType & APIResponseType {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      familyRequest: {
        createDateTime: body.familyRequest.createDateTime,
        id: body.familyRequest.id,
        lastUpdateDateTime: body.familyRequest.lastUpdateDateTime,
        lastUpdateReason: body.familyRequest.lastUpdateReason,
        mobileNumber: body.familyRequest.mobileNumber,
        requesterFirstNameAr: body.familyRequest.requesterFirstNameAr,
        requesterFirstNameEn: body.familyRequest.requesterFirstNameEn,
        requesterPOI: body.familyRequest.requesterPOI,
        status: body.familyRequest.status,
        type: body.familyRequest.type,
        profilePicture: body.familyRequest.profilePicture,
        statusCategory: body.familyRequest.statusCategory,
      },
    };
  }
}
export default FamilyMapping;
