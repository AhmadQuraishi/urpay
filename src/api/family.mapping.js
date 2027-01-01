//@flow

import type {APIResponseStructureType, APIResponseType} from '../util/types';
import {
  CreateFamilyRequestReqType,
  CreateFamilyRequestResType,
  FamilyMemberBlocks,
  GetFamilyPermissionsReqType,
  MarkMissionAsAchieveReqType,
  MarkMissionAsAchieveResType,
  ValidateAutoTopupReqType,
  UpdateProofOfAchievementReqType,
  UpdateProofOfAchievementResType,
  DeleteProofOfAchievementReqType,
  DeleteProofOfAchievementResType,
  EditFamilyRequestResType,
  EditFamilyRequestReqType,
  DeleteFamilyMissionReqType,
  DeleteFamilyMissionResType,
  RewardReminderReqType,
} from './family.types';
import type {
  GetFamilyRequestsReqType,
  GetFamilyRequestsResType,
  UpdateFamilyRequestReqType,
  UpdateFamilyRequestResType,
  FamilyTopupValidateReqType,
  FamilyTopupValidateResType,
  FamilyTopupValidateFeesType,
  FamilyProfileDetailsInquiryResType,
  FamilyMemberType,
  FamilyMemberWalletType,
  GetFamilyRequestItemType,
  UpdateFamilyMemberKYCReqType,
  UpdateFamilyMemberKYCResType,
  FamilyTopupExecuteResType,
  GetFamilyPermissionsResType,
  UpdateFamilyPermissionsReqType,
  UpdateFamilyPermissionsResType,
  UpdateFamilyMemberStatusReqType,
  GetFamilyMemberPermissionsReqType,
  GetFamilyMemberPermissionsResType,
  FamilyProfileManageResType,
  ValidateAutoTopupResType,
  CreateAutoTopupResType,
  CreateAutoTopupReqType,
  GetAutoTopupsReqType,
  GetAutoTopupsResType,
  UpdateAutoTopupReqType,
  UpdateAutoTopupResType,
  DeleteAutoTopupReqType,
  DeleteAutoTopupResType,
  CreateFamilyMissionReqType,
  CreateFamilyMissionResType,
  GetFamilyMissionsReqType,
  GetFamilyMissionsResType,
  GetFamilyMissionsDetailResType,
  GetFamilyMissionsDetailReqType,
  AddfamilyMissionsCommentReqType,
  AddfamilyMissionsCommentResType,
  GetFamilyMissionsProofReqType,
  GetFamilyMissionsProofResType,
  SendRewardFamilyResType,
  ValidateRewardFamilyResType,
  ValidateRewardFamilyReqType,
  SendRewardFamilyReqType,
  FamilyProfileManageReqType,
  rejectMemberMissionReqType,
  RejectMemberMissionResType,
  UpdateFamilyMissionReqType,
  EditFamilyMissionResType,
  EditFamilyMissionReqType,
  CreateVerifyMobileFamilyReqType,
  CreateVerifyMobileFamilyResType,
  CreateARBFamilyRequestReqType,
  CreateFamilyProspectRelationRequestReqType,
  CreateFamilyProspectRelationRequestResType,
  CreateFamilyProspectRequestReqType,
  UpdateProspectFamilyKycReqType,
  UpdateProspectFamilyKycResType,
  FamilyMission,
  GetFamilyMembersMissionsCountReqType,
  GetFamilyRequestDetailsResType,
} from './family.types';
import type {
  MoneyRequestUpdateReqType,
  MoneyRequestUpdateResType,
} from './moneyRequest.types';
import {Util} from 'urpay/utils';
import type {AutoTopupModalContextData} from '../container/parentControlDashboard/autoTopup/autoTopupModal';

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

  createFamilyProspectRelationRequestReq(
    req: CreateFamilyProspectRelationRequestReqType
  ): CreateFamilyProspectRelationRequestReqType {
    const data: CreateFamilyProspectRelationRequestReqType = {
      familyProspectPOI: req.familyProspectPOI,
    };
    return data;
  }

  createFamilyProspectRequestReq(
    req: CreateFamilyProspectRequestReqType
  ): CreateFamilyProspectRequestReqType {
    const data: CreateFamilyProspectRequestReqType = {
      familyProspectRelationId: req.familyProspectRelationId,
      approvedUnverifiedMobileNumber: req.approvedUnverifiedMobileNumber,
    };
    if (req.dateOfBirth) {
      data.dateOfBirth = req.dateOfBirth;
    }

    if (req.dateOfBirthHijri) {
      data.dateOfBirthHijri = req.dateOfBirthHijri;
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
  createFamilyProspectRelationRequestRes(res: any): APIResponseType {
    const header = res.header;
    const body: CreateFamilyProspectRelationRequestResType = res.body;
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
      body: {
        familyProspectRelationId: body.familyProspectRelationId,
        relationship: body.relationship,
      },
    };
  }
  async createVerifyMobileFamilyReq(
    req: CreateVerifyMobileFamilyReqType
  ): CreateVerifyMobileFamilyReqType {
    const passcode = await Util.Functions.RSAEncryption(req.passCode);
    return {
      requesterPOI: {
        poiNumber: req.poiNumber,
        poiType: req.poiType,
      },
      familyMemberNewMobileNumber: req.familyMemberNewMobileNumber,
      passCode: passcode,
    };
  }

  createVerifyMobileFamilyRes(
    res: CreateVerifyMobileFamilyResType
  ): CreateVerifyMobileFamilyResType {
    return {
      requestId: res.requestId,
    };
  }

  editFamilyRequestReq(
    req: EditFamilyRequestReqType
  ): EditFamilyRequestReqType {
    return {
      req,
    };
  }

  editFamilyRequestRes(
    res: EditFamilyRequestResType
  ): EditFamilyRequestResType {
    return {
      res,
    };
  }
  UpdateProofOfAchievementReq(
    req: UpdateProofOfAchievementReqType
  ): UpdateProofOfAchievementReqType {
    return {
      missionId: req.missionId,
      proofOfAchievementContent: req.proofOfAchievementContent,
      proofOfAchievementFileName: req.proofOfAchievementFileName,
      proofOfAchievementFileType: req.proofOfAchievementFileType,
    };
  }
  UpdateProofOfAchievementRes(
    res: UpdateProofOfAchievementResType
  ): UpdateProofOfAchievementResType {
    return {
      proofOfAchievementLastUpdateTimestamp:
        res.proofOfAchievementLastUpdateTimestamp,
      proofOfAchievementReference: res.proofOfAchievementReference,
    };
  }

  DeleteProofOfAchievementReq(
    req: DeleteProofOfAchievementReqType
  ): DeleteProofOfAchievementReqType {
    return {
      missionId: req.missionId,
    };
  }
  DeleteProofOfAchievementRes(
    res: DeleteProofOfAchievementResType
  ): DeleteProofOfAchievementResType {
    return {};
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
          mobileNumber: element.mobileNumber,
          requesterFirstNameAr: element.requesterFirstNameAr,
          requesterFirstNameEn: element.requesterFirstNameEn,
          status:
            element.type === 'LINK_TO_FAMILY' && element.status === 'APPROVED'
              ? 'PENDING'
              : element.status,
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

  familyTopupValidateReq(req: FamilyTopupValidateReqType): any {
    return {
      amount: {
        currency: req.currency,
        value: req.value,
      },
      familyHeadWalletNumber: req.familyHeadWalletNumber,
      familyMemberWalletNumber: req.familyMemberWalletNumber,
      transactionRequestType: req.transactionRequestType,
    };
  }

  familyTopupValidateRes(
    res: any
  ): {body: FamilyTopupValidateResType} & APIResponseType {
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
    return body;
  }

  familyTopupExecuteReq(req: FamilyTopupValidateReqType): any {
    return {
      amount: {
        currency: req.currency,
        value: req.value,
      },
      familyHeadWalletNumber: req.familyHeadWalletNumber,
      familyMemberWalletNumber: req.familyMemberWalletNumber,
      transactionRequestType:
        Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_TOPUP,
    };
  }

  familyTopupExecuteRes(
    res: any
  ): {body: FamilyTopupExecuteResType} & APIResponseType {
    const header = res.header;
    const body: FamilyTopupExecuteResType = res.body;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {transactionReferenceId: body.transactionReferenceId};
  }

  familyProfileDetailsInquiryReq(req: any): any {
    return {};
  }

  familyProfileDetailsInquiryRes(
    res: FamilyProfileDetailsInquiryResType
  ): {body: FamilyProfileDetailsInquiryResType} & APIResponseType {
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
      familyMembers:
        body.familyMembers === null
          ? null
          : body.familyMembers.map((element: FamilyMemberType, index) => ({
              consumerId: element.consumerId,
              email: element.email,
              incomeRange: element.incomeRange,
              isIdAboutToExpire: element.isIdAboutToExpire,
              isIdExpired: element.isIdExpired,
              isIdValidated: element.isIdValidated,
              isKYCValid: element.isKYCValid,
              jobCategory: element.jobCategory,
              kycDate: element.kycDate,
              mobileNumber: element.mobileNumber,
              isKYCAboutToExpire: element.isKYCAboutToExpire,
              isIdRenewalEnabled: element.isIdRenewalEnabled,
              numberOfDaysBeforeIdExpiry: element.numberOfDaysBeforeIdExpiry,
              numberOfDaysBeforeKYCExpiry: element.numberOfDaysBeforeKYCExpiry,
              nameAr: {
                familyName: element.nameAr.familyName,
                fatherName: element.nameAr.fatherName,
                firstName: element.nameAr.firstName,
                fullName: element.nameAr.fullName,
                grandFatherName: element.nameAr.grandFatherName,
              },
              nameEn: {
                familyName: element.nameEn.familyName,
                fatherName: element.nameEn.fatherName,
                firstName: element.nameEn.firstName,
                fullName: element.nameEn.fullName,
                grandFatherName: element.nameEn.grandFatherName,
              },
              profilePicture: element.profilePicture,
              showName: element.showName,
              showProfilePicture: element.showProfilePicture,
              status: element?.status,
              notifyFamilyHead: element.notifyFamilyHead,
              wallets: element?.wallets?.map(
                (innerElement: FamilyMemberWalletType, index) => {
                  return {
                    availableBalance: innerElement.availableBalance,
                    currentBalance: innerElement.currentBalance,
                    tierId: innerElement.tierId,
                    type: innerElement.type,
                    walletNumber: innerElement.walletNumber,
                    autoTopupDetails: innerElement.autoTopupDetails,
                  };
                }
              ),
              blocks: element?.blocks?.map((item: FamilyMemberBlocks) => {
                return {
                  blockReason: item.blockReason,
                  partyId: item.partyId,
                };
              }),
              freezed: element?.blocks
                ? !element?.blocks?.every(
                    (item: FamilyMemberBlocks) =>
                      item.blockReason !==
                      Util.Constants.FAMILY_BLOCKS_ITEMS.FREEZE_MEMBER_ACCOUNT
                  )
                : false,
            })),

      isFamilyHead: body.isFamilyHead,
      isFamilyMember: body.isFamilyMember,
      dependentProspects: body.dependentProspects,
    };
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

  updateProspectFamilyKycReq(
    req: UpdateProspectFamilyKycReqType
  ): Omit<UpdateProspectFamilyKycReqType, 'dependentProspectId'> {
    return {
      employmentStatus: req.employmentStatus,
      incomeRange: req.incomeRange,
      incomeSource: req.incomeSource,
      isPoliticallyRelated: req.isPoliticallyRelated,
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

  updateProspectFamilyKycRes(res: any): APIResponseType {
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
    };
  }

  getFamilyPermissionsRes(
    res: any
  ): GetFamilyPermissionsResType & APIResponseType {
    const header = res.header;
    const body: GetFamilyPermissionsResType = res.body;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      familyPermissions: body.familyPermissions?.reduce((acc, p) => {
        acc[p.transactionGroupCode] = p;
        return acc;
      }, {}),
    };
  }

  updateFamilyPermissionsReq(
    req: UpdateFamilyPermissionsReqType
  ): UpdateFamilyPermissionsReqType {
    return {
      familyPermissions: req.familyPermissions,
    };
  }

  updateFamilyPermissionsRes(
    res: any
  ): UpdateFamilyPermissionsResType & APIResponseType {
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
    };
  }

  updateFamilyMemberStatusReq(
    req: UpdateFamilyMemberStatusReqType
  ): UpdateFamilyMemberStatusReqType & APIResponseType {
    return {
      action: req.action,
      reason: req.reason,
    };
  }

  updateFamilyMemberStatusRes(
    res: any
  ): UpdateFamilyMemberStatusReqType & APIResponseType {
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
    };
  }

  getFamilyMemberPermissionsReq(
    req: GetFamilyMemberPermissionsReqType
  ): GetFamilyMemberPermissionsReqType & APIResponseType {
    return {
      invalidateCache: req?.invalidateCache,
    };
  }

  getFamilyMemberPermissionsRes(
    res: any
  ): GetFamilyMemberPermissionsResType & APIResponseType {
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
      familyPermissions: body.familyPermissions.reduce((acc, curr) => {
        acc[curr.transactionGroupCode] = curr.isEnabled;
        acc[`${curr.transactionGroupCode}_details`] = curr;

        return acc;
      }, {}),
    };
  }

  validateAutoTopupReq(
    req: AutoTopupModalContextData
  ): ValidateAutoTopupReqType & APIResponseType {
    return {
      amount: {
        currency: 'SAR',
        value: req.amount,
      },
      day:
        req.durationValue && req.durationType !== 'DAILY'
          ? parseInt(req.durationValue)
          : undefined,
      familyHeadWalletNumber: req.headWalletNumber.toString(),
      frequency: req.durationType,
      membersWalletNumbers: [
        req.member.wallets[0].walletNumber,
        ...req.otherMembers.map(
          (member: FamilyMemberType) => member.wallets[0].walletNumber
        ),
      ],
      transactionRequestType: 'FAMILY_AUTO_TOPUP',
      timeSlot: req.timeSlot,
    };
  }

  validateAutoTopupRes(res: any): ValidateAutoTopupResType {
    const header = res.header;
    const body = (res.body: {
      familyAutoTopupConfigValidateResponses: Array<{
        familyMemberWalletNumber: string,
        statusCode: string,
      }>,
    } | null);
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

  createAutoTopupReq(
    req: AutoTopupModalContextData
  ): CreateAutoTopupReqType & APIResponseType {
    return {
      amount: {
        currency: 'SAR',
        value: parseFloat(req.amount),
      },
      familyHeadWalletNumber: req.headWalletNumber.toString(),
      frequency: req.durationType,
      membersWalletNumbers: [
        req.member.wallets[0].walletNumber,
        ...req.otherMembers.map(
          (member: FamilyMemberType) => member.wallets[0].walletNumber
        ),
      ],
      transactionRequestType: 'FAMILY_AUTO_TOPUP',
      day:
        req.durationValue && req.durationType !== 'DAILY'
          ? parseInt(req.durationValue)
          : undefined,
      timeSlot: req.timeSlot,
    };
  }

  createAutoTopupRes(res: any): CreateAutoTopupResType {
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
      withError: false,
      body: body,
    };
  }

  CreateFamilyMissionRes(
    res: any
  ): CreateFamilyMissionResType & APIResponseType {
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
      withError: false,
      body: body,
    };
  }

  DeleteFamilyMissionRes(
    res: any
  ): DeleteFamilyMissionResType & APIResponseType {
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
      withError: false,
      body: body,
    };
  }

  EditFamilyMissionRes(res: any): EditFamilyMissionResType & APIResponseType {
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
      withError: false,
      body: body,
    };
  }

  getAutoTopupsReq(
    req: GetAutoTopupsReqType
  ): GetAutoTopupsReqType & APIResponseType {
    return {};
  }

  getAutoTopupsRes(res): GetAutoTopupsResType & APIResponseType {
    const header = res.header;
    const body: GetAutoTopupsResType = res.body;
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
      body: body?.familyAutoTopupsConfigs && body?.familyAutoTopupsConfigs[0],
    };
  }

  updateAutoTopupReq(
    req: AutoTopupModalContextData
  ): UpdateAutoTopupReqType & APIResponseType {
    return {
      action: req.status === 'ACTIVE' ? 'ENABLE' : 'DISABLE',
      amount: req.amount
        ? {
            currency: 'SAR',
            value: parseFloat(req.amount),
          }
        : undefined,
      day:
        req.durationValue && req.durationType !== 'DAILY'
          ? parseInt(req.durationValue)
          : undefined,
      frequency: req.durationType,
      timeSlot: req.timeSlot,
    };
  }

  updateAutoTopupRes(res): UpdateAutoTopupResType & APIResponseType {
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
    };
  }

  deleteAutoTopupReq(
    req: AutoTopupModalContextData
  ): DeleteAutoTopupReqType & APIResponseType {
    return {
      orderId: req.id,
    };
  }

  deleteAutoTopupRes(res): DeleteAutoTopupResType & APIResponseType {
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
    };
  }

  // duplicated
  // getFamilyMemberPermissionsRes(
  //   res: any,
  // ): GetFamilyMemberPermissionsResType & APIResponseType {
  //   const header = res.header;
  //   const body = res.body;
  //   const validate = this.validate(header);
  //   if (validate !== null) {
  //     return {
  //       withError: true,
  //       errorCode: validate,
  //       body: null,
  //     };
  //   }
  //   return {
  //     familyPermissions: body.familyPermissions.reduce((acc, curr) => {
  //       acc[curr.transactionGroupCode] = curr.isEnabled;
  //       acc[`${curr.transactionGroupCode}_details`] = curr;

  //       return acc;
  //     }, {}),
  //   };
  // }

  familyProfileManageReq(req: FamilyProfileManageReqType) {
    return {
      notifyFamilyHead: req.notifyFamilyHead,
    };
  }

  familyProfileManageRes(
    res: FamilyProfileManageResType
  ): FamilyProfileManageResType {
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
    return {};
  }
  CreateFamilyMission(
    req: CreateFamilyMissionReqType
  ): CreateFamilyMissionReqType & APIResponseType {
    const data = {
      endDate: req.endDate,
      familyMembers: req.familyMembers,
      missionIconId: req.missionIconId,
      missionName: req.missionName,
      missionType: req.missionType.toUpperCase(),
      rewardAmount: parseFloat(req.rewardAmount),
      startDate: req.startDate,
    };
    if (req.savingAmount) {
      data['savingAmount'] = parseFloat(req.savingAmount);
    }
    if (req.missionRule) {
      data['missionRule'] = req.missionRule;
    }
    return data;
  }
  DeleteFamilyMission(
    req: DeleteFamilyMissionReqType
  ): DeleteFamilyMissionReqType & APIResponseType {
    return {
      missionId: req.missionId,
    };
  }
  EditFamilyMissionReq(
    req: EditFamilyMissionReqType
  ): EditFamilyMissionReqType & APIResponseType {
    return {
      endDate: req.endDate,
      missionId: req.missionId,
      missionName: req.missionName,
      missionRule: req.missionRule,
      rewardAmount: parseFloat(req.rewardAmount),
      savingAmount: req.savingAmount,
      startDate: req.startDate,
      missionIconId: req.missionIconId,
    };
  }
  getFamilyMissionReq(
    req: GetFamilyMissionsReqType
  ): GetFamilyMissionsReqType & APIResponseType {
    return {
      familyMemberConsumerId: req.familyMemberConsumerId,
      limit: req.limit,
      offset: req.offset,
      missionStatusCategory: req.missionStatusCategory,
    };
  }
  // getFamilyMissionReq(
  //   req: GetFamilyMissionsReqType,
  // ): GetFamilyMissionsReqType & APIResponseType {
  //   return {};
  // }
  getFamilyMissionRes(res): GetFamilyMissionsResType & APIResponseType {
    const header = res.header;
    const body: GetFamilyMissionsResType = res.body;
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
  getMissionByIdReq(
    req: GetFamilyMissionsDetailReqType
  ): GetFamilyMissionsDetailReqType & APIResponseType {
    return {
      missionId: req.missionId,
    };
  }
  getFamilyMembersMissionsCountReq(
    req: GetFamilyMembersMissionsCountReqType
  ): GetFamilyMembersMissionsCountReqType & APIResponseType {
    return {
      missionTypeCategory: req.missionTypeCategory,
    };
  }
  getMissionByIdRes(res): GetFamilyMissionsDetailResType & APIResponseType {
    const header = res.header;
    const body: GetFamilyMissionsDetailResType = res.body;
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
  AddfamilyMissionsCommentreq(
    req: AddfamilyMissionsCommentReqType
  ): AddfamilyMissionsCommentReqType & APIResponseType {
    return {
      comment: req.comment,
      missionId: req.missionId,
    };
  }

  AddfamilyMissionsCommentRes(
    res: any
  ): AddfamilyMissionsCommentResType & APIResponseType {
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
      withError: false,
      body: body,
    };
  }
  getFamilyMembersMissionsCountRes(
    res: any
  ): FamilyMembersMissionsCountResType & APIResponseType {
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
      withError: false,
      body: body,
    };
  }
  getMissionProofReq(
    req: GetFamilyMissionsProofReqType
  ): GetFamilyMissionsProofReqType & APIResponseType {
    return {
      missionId: req.missionId,
      proofOfAchievementReferenceId: req.proofOfAchievementReferenceId,
    };
  }
  MarkMissionAsAchieveReq(
    req: MarkMissionAsAchieveReqType
  ): MarkMissionAsAchieveReqType & APIResponseType {
    return {
      missionId: req.missionId,
    };
  }
  MarkMissionAsAchieveRes(
    res: any
  ): MarkMissionAsAchieveResType & APIResponseType {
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
      withError: false,
      body: body,
    };
  }
  getMissionProofRes(res): GetFamilyMissionsProofResType & APIResponseType {
    const header = res.header;
    const body: GetFamilyMissionsProofReqType = res.body;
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

  sendFamilyRewardReq(
    req: SendRewardFamilyReqType
  ): SendRewardFamilyReqType & APIResponseType {
    return {
      missionId: req.missionId,
    };
  }

  sendFamilyRewardRes(res: SendRewardFamilyResType): SendRewardFamilyResType {
    return {
      transactionReferenceId: res.transactionReferenceId,
    };
  }

  validateFamilyRewardReq(
    req: ValidateRewardFamilyReqType
  ): ValidateRewardFamilyReqType & APIResponseType {
    return {
      missionId: req.missionId,
    };
  }

  validateFamilyRewardRes(
    res: ValidateRewardFamilyResType
  ): ValidateRewardFamilyResType {
    return {
      fees: res.fees,
    };
  }

  rejectFamilyMemberRewardReq(
    req: rejectMemberMissionReqType
  ): rejectMemberMissionReqType & APIResponseType {
    return {
      missionId: req.missionId,
    };
  }

  rejectFamilyMemberRewardRes(
    res: RejectMemberMissionResType
  ): RejectMemberMissionResType {
    return {};
  }

  UpdateFamilyMissionReq(
    req: UpdateFamilyMissionReqType
  ): UpdateFamilyMissionReqType & APIResponseType {
    return {
      endDate: req.endDate,
      missionName: req.missionName,
      missionId: req.missionId,
      missionRule: req.missionRule,
      rewardAmount: parseFloat(req.rewardAmount),
      savingAmount: req.savingAmount,
      startDate: req.startDate,
    };
  }
  UpdateFamilyMissionRes(
    res: any
  ): CreateFamilyMissionResType & APIResponseType {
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
      withError: false,
      body: body,
    };
  }

  RewardReminderReq(req: RewardReminderReqType) {
    return {
      missionId: req.missionId,
    };
  }

  RewardReminderRes(res: any): APIResponseType & {body: RewardReminderResType} {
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
      withError: false,
      body: body,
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
        lastUpdateReasonCode: body.familyRequest.lastUpdateReasonCode,
        mobileNumber: body.familyRequest.mobileNumber,
        requesterFirstNameAr: body.familyRequest.requesterFirstNameAr,
        requesterFirstNameEn: body.familyRequest.requesterFirstNameEn,
        status: body.familyRequest.status,
        type: body.familyRequest.type,
        profilePicture: body.familyRequest.profilePicture,
        statusCategory: body.familyRequest.statusCategory,
      },
    };
  }
}
export default FamilyMapping;
