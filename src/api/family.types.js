//@flow
import type {APIResponseType, WalletTypes} from '../util/types';
import {Constants} from '../util/constants';
import {Util} from 'urpay/utils';
import {reportLogBoxError} from 'react-native/Libraries/LogBox/Data/LogBoxData';
import type {AutoTopupModalContextData} from '../container/parentControlDashboard/autoTopup/autoTopupModal';

export interface FamilyInterface {
  createFamilyRequest(
    req: CreateFamilyRequestReqType
  ): Promise<{body: CreateFamilyRequestResType} & APIResponseType>;
  createFamilyProspectRequest(
    req: CreateFamilyProspectRequestReqType
  ): Promise<{body: CreateFamilyRequestResType} & APIResponseType>;
  createFamilyProspectRelationRequest(
    req: CreateFamilyProspectRelationRequestReqType
  ): Promise<
    {body: CreateFamilyProspectRelationRequestResType} & APIResponseType,
  >;

  createFamilyMission(
    req: CreateFamilyMissionReqType
  ): Promise<{body: CreateFamilyMissionResType} & APIResponseType>;

  rejectFamilyRequest(
    req: rejectMemberMissionReqType
  ): Promise<{body: RejectMemberMissionResType} & APIResponseType>;

  getFamilyMissions(
    req: GetFamilyMissionsReqType
  ): Promise<{body: GetFamilyMissionsResType} & APIResponseType>;
  getFamilyRequests(
    req: GetFamilyRequestsReqType
  ): Promise<{body: GetFamilyRequestsResType} & APIResponseType>;

  updateFamilyRequest(
    req: UpdateFamilyRequestReqType
  ): Promise<{body: UpdateFamilyRequestResType} & APIResponseType>;

  familyTopupValidate(
    req: FamilyTopupValidateReqType
  ): Promise<{body: FamilyTopupValidateResType} & APIResponseType>;

  familyTopupExecute(
    req: FamilyTopupExecuteReqType
  ): Promise<{body: FamilyTopupExecuteResType} & APIResponseType>;

  familyProfileDetailsInquiry(
    req: FamilyProfileDetailsInquiryReqType
  ): Promise<{body: FamilyProfileDetailsInquiryResType} & APIResponseType>;

  updateFamilyMemberKYC(
    req: UpdateFamilyMemberKYCReqType
  ): Promise<{body: UpdateFamilyMemberKYCResType} & APIResponseType>;

  updateProspectFamilyKyc(
    req: UpdateProspectFamilyKycReqType
  ): Promise<{body: UpdateProspectFamilyKycResType} & APIResponseType>;

  getFamilyPermissions(
    req: GetFamilyPermissionsReqType
  ): Promise<{body: GetFamilyPermissionsResType} & APIResponseType>;

  updateFamilyPermissions(
    req: UpdateFamilyPermissionsReqType
  ): Promise<{body: UpdateFamilyPermissionsResType} & APIResponseType>;

  updateFamilyStatusMember(
    req: UpdateFamilyMemberStatusReqType
  ): Promise<{body: UpdateFamilyMemberStatusResType} & APIResponseType>;

  updateProofOfAchievement(
    req: UpdateProofOfAchievementReqType
  ): Promise<{body: UpdateProofOfAchievementResType} & APIResponseType>;
  getFamilyMemberPermissions(
    req: GetFamilyMemberPermissionsReqType
  ): Promise<{body: GetFamilyMemberPermissionsResType} & APIResponseType>;
  familyProfileManage(
    req: FamilyProfileManageReqType
  ): Promise<{body: FamilyProfileManageResType} & APIResponseType>;

  validateAutoTopup(
    req: AutoTopupModalContextData
  ): Promise<{body: ValidateAutoTopupResType} & APIResponseType>;

  createAutoTopup(
    req: AutoTopupModalContextData
  ): Promise<{body: CreateAutoTopupResType} & APIResponseType>;

  getAutoTopups(
    req: GetAutoTopupsReqType
  ): Promise<{body: GetAutoTopupsResType} & APIResponseType>;

  updateAutoTopup(
    req: UpdateAutoTopupReqType
  ): Promise<{body: UpdateAutoTopupReqType} & APIResponseType>;

  deleteAutoTopup(
    req: DeleteAutoTopupReqType
  ): Promise<{body: DeleteAutoTopupReqType} & APIResponseType>;
  AddfamilyMissionsComment(
    req: AddfamilyMissionsCommentReqType
  ): Promise<{body: AddfamilyMissionsCommentResType} & APIResponseType>;
  getMissionsById(
    req: GetFamilyMissionsDetailReqType
  ): Promise<{body: GetFamilyMissionsDetailResType} & APIResponseType>;
  getMissionProof(
    req: GetFamilyMissionsProofReqType
  ): Promise<{body: GetFamilyMissionsProofResType} & APIResponseType>;
  SendRewardFamilyMember(
    req: SendRewardFamilyReqType
  ): Promise<{body: SendRewardFamilyResType} & APIResponseType>;
  updateMission(
    req: UpdateFamilyMissionReqType
  ): Promise<{body: UpdateFamilyMissionResType} & APIResponseType>;

  RewardReminder(
    req: RewardReminderReqType
  ): Promise<{body: RewardReminderResType} & APIResponseType>;

  createARBFamilyRequest(
    req: CreateARBFamilyRequestReqType
  ): Promise<{body: CreateFamilyRequestResType} & APIResponseType>;
}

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

export type CreateFamilyProspectRelationRequestReqType = {
  familyProspectPOI: {
    poiNumber: string,
    poiType: 'IQA' | 'NAT',
  },
};

export type CreateFamilyProspectRequestReqType = {
  familyProspectRelationId: string,
  approvedUnverifiedMobileNumber: string,
  dateOfBirth?: string,
  dateOfBirthHijri?: string,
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

export type CreateVerifyMobileFamilyReqType = {
  poiNumber: string,
  poiType: string,
  familyMemberNewMobileNumber: string,
  passCode: string,
};
export type CreateVerifyMobileFamilyResType = {
  requestId: string,
};

export type CreateFamilyRequestResType = {
  requestId: string,
};

export type CreateFamilyProspectRelationRequestResType = {
  familyProspectRelationId: string,
  relationship: string,
};

export type EditFamilyRequestReqType = any;

export type EditFamilyRequestResType = any;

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
  invalidateCache: boolean,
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
  reason?: string,
  reasonCode?: string,
  familyMemberDateOfBirth?: string,
};

export type UpdateFamilyRequestResType = {
  status: 'UNVERIFIED' | 'VERIFIED',
  familyMemberConsumerId: string,
};

export type FamilyTopupValidateReqType = {
  currency: string,
  value: number,
  familyHeadWalletNumber: string,
  familyMemberWalletNumber: string,
  transactionRequestType?: req.transactionRequestType,
};

export type FamilyTopupValidateResType = {
  fees: FamilyTopupValidateFeesType[],
};

export type FamilyTopupValidateFeesType = {
  category: 'FIXED' | 'PERCENTAGE',
  feeAmount: {
    currency: string,
    value: number,
  },
  isVisible: boolean,
  mode: 'CREDIT_LESS' | 'DEBIT_MORE',
  percentage: number,
  type: 'PARTNER' | 'PAY',
  vatAmount: {
    currency: string,
    value: number,
  },
};

export type FamilyTopupExecuteReqType = {
  fees: FamilyTopupValidateFeesType[],
};

export type FamilyTopupExecuteResType = {
  transactionReferenceId: string,
};

export type FamilyProfileDetailsInquiryResType = {
  dependentProspects: DependentProspectType[],
  familyMembers: FamilyMemberType[],
  isFamilyHead: boolean,
  isFamilyMember: boolean,
  haveFamily: boolean,
};

export type FamilyProfileDetailsInquiryReqType = {};

export type DependentProspectType = {
  creationDateAndTime: string,
  mobileNumber?: string,
  prospectId: string,
  status:
    | 'ACTIVE'
    | 'EXPIRED'
    | 'LINKED_ANOTHER_HEAD'
    | 'NOT_APPLICABLE_AGE_LIMIT'
    | 'NOT_APPLICABLE_ID_EXPIRED',
  kycDetails?: {
    employmentStatus?: 'STUDENT',
    incomeRange?: string,
    incomeSource?: string,
    isKYCValid: boolean,
    isPoliticallyRelated?: boolean,
    kycUpdateDateAndTime?: string,
  },
  verificationDetails: {
    description?: string,
    consumerNameAr: {
      familyName: string,
      fatherName: string,
      firstName: string,
      fullName: string,
      grandFatherName?: string,
    },
    consumerNameEn: {
      familyName: string,
      fatherName: string,
      firstName: string,
      fullName: string,
      grandFatherName?: string,
    },
    dateOfBirth?: string,
    dateOfBirthHijri: string,
    gender: 'MALE' | 'FEMALE',
    nationality: string,
    verificationSource: string,
    poiDetails: {
      firstAndLastNameAr?: string,
      firstAndLastNameEn?: string,
      poi: {
        poiNumber: number,
        poiType: 'IQA' | 'BOR' | 'NAT',
      },
      poiExpiryDate?: string,
      poiExpiryDateHijri: string,
      poiIssuanceCountry?: string,
      poiIssueDate?: string,
      poiIssueDateHijri?: string,
    },
  },
};

export type FamilyMemberType = {
  consumerId: string,
  email: string,
  incomeRange: string,
  isIdExpired: boolean,
  isIdValidated: boolean,
  isKYCValid: boolean,
  jobCategory: string,
  kycDate: string,
  mobileNumber: string,
  notifyFamilyHead: boolean,
  isKYCAboutToExpire?: boolean,
  numberOfDaysBeforeKYCExpiry?: number,
  isIdAboutToExpire?: boolean,
  numberOfDaysBeforeIdExpiry?: number,
  isIdRenewalEnabled?: boolean,
  nameAr: {
    familyName: string,
    fatherName: string,
    firstName: string,
    fullName: string,
    grandFatherName: string,
  },
  nameEn: {
    familyName: string,
    fatherName: string,
    firstName: string,
    fullName: string,
    grandFatherName: string,
  },
  profilePicture: string,
  showName: boolean,
  showProfilePicture: boolean,
  status: 'ACTIVE' | 'INACTIVE',
  wallets: FamilyMemberWalletType[],
  blocks: FamilyMemberBlocks[],
  freezed: boolean,
};

export type FamilyMemberWalletType = {
  availableBalance: number,
  currentBalance: number,
  tierId: string,
  type: string,
  walletNumber: string,
  autoTopupDetails:
    | null
    | ({
        id: string,
        failCount: number,
        membersWalletNumber: string,
        status: string,
        lastRunDateAndTime: string,
        lastRunStatusCode: string,
        updateDateAndTime: string,
        createDateAndTime: string,
      } & AutoTopupType),
};

export type FamilyMemberBlocks = {
  blockReason: string,
  partyId: string,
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

export type UpdateProspectFamilyKycReqType = {
  dependentProspectId: string,
  employmentStatus: string,
  incomeRange: string,
  incomeSource: string,
  isPoliticallyRelated: boolean,
};

export type UpdateFamilyMemberKYCResType = {
  newConsumerStatus: 'ACTIVE' | 'INACTIVE',
  oldConsumerStatus: 'DISABLED' | 'ENABLED',
};

export type FamilyProfileManageReqType = {
  familyMemberId: string,
  notifyFamilyHead: boolean,
};
export type FamilyProfileManageResType = {
  notifyFamilyHead: boolean,
};
export type GetFamilyPermissionsReqType = {
  familyMemberId: number,
};

export type GetFamilyPermissionsResType = {
  familyPermissions: [
    {
      isEnabled: boolean,
      transactionGroupCode: TransactionGroupCodeType,
      outgoingDailyLimit: number,
      outgoingMonthlyLimit: number,
      outgoingWeeklyLimit: number,
      enabled: boolean,
    },
  ],
};
export type TransactionGroupCodeType = string;
export type UpdateFamilyPermissionsReqType = {
  familyMemberId: number,
  familyPermissions: [
    {
      isEnabled: boolean,
      transactionGroupCode: TransactionGroupCodeType,
      outgoingDailyLimit: number,
      outgoingMonthlyLimit: number,
      outgoingWeeklyLimit: number,
      enabled: boolean,
    },
  ],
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

export type UpdateFamilyPermissionsResType = {};

export type UpdateFamilyMemberStatusReqType = {
  action: 'DELINK' | 'FREEZE' | 'UNFREEZE',
  reason: string,
};

export type UpdateFamilyMemberStatusResType = {};

export type GetFamilyMemberPermissionsReqType = {
  invalidateCache: boolean,
};

export type GetFamilyMemberPermissionsResType = {
  familyPermissions: [
    {
      isEnabled: boolean,
      transactionGroupCode: string,
      outgoingDailyLimit: number,
      outgoingMonthlyLimit: number,
      outgoingWeeklyLimit: number,
    },
  ],
};
export type AutoTopupType = {
  amount: {
    currency: 'SAR',
    value: number,
  },
  familyHeadWalletNumber: string,
  frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY',
  membersWalletNumbers?: Array<string>,
  transactionRequestType?: 'FAMILY_AUTO_TOPUP',
  day?: number,
  timeSlot: 'MORNING' | 'AFTERNOON' | 'NIGHT',
};

export type ValidateAutoTopupReqType = AutoTopupType;

export type ValidateAutoTopupResType = {
  withError: boolean,
  errorCode?: string,
  body: {
    familyAutoTopupConfigValidateResponses: Array<{
      familyMemberWalletNumber: string,
      statusCode: string,
    }>,
  } | null,
};

export type CreateAutoTopupReqType = AutoTopupType;

export type CreateAutoTopupResType = {
  withError: boolean,
  errorCode?: string,
  body: {
    familyAutoTopupConfigCreateResponses: {
      familyMemberWalletNumber: string,
      orderId: string,
      statusCode: string,
    }[],
  } | null,
};

export type GetAutoTopupsReqType = {
  familyMemberId: number,
  limit: number,
  offset: number,
};

export type GetAutoTopupsResType = {
  autoTopupConfigsCount: number,
  familyAutoTopupsConfigs: [
    {
      id: string,
      failCount: number,
      membersWalletNumber: string,
      status: string,
      lastRunDateAndTime: string,
      lastRunStatusCode: string,
      updateDateAndTime: string,
      createDateAndTime: string,
    } & AutoTopupType,
  ],
};

export type UpdateAutoTopupReqType = {
  action: 'ENABLE' | 'DISABLE',
  amount?: {
    currency: 'SAR',
    value: number,
  },
  frequency?: 'DAILY' | 'WEEKLY' | 'MONTHLY',
  day?: number,
  timeSlot?: 'MORNING' | 'AFTERNOON' | 'NIGHT',
};
export type CreateFamilyMissionReqType = {
  endDate: string,
  familyMembers: string[],
  missionIconId?: string,
  missionName?: string,
  missionRule?: string,
  missionType: FamilyMission['missionType'],
  rewardAmount: number,
  savingAmount?: number,
  startDate: string,
};
export type DeleteFamilyMissionReqType = {
  missionId: string,
};
export type DeleteFamilyMissionResType = any;
export type EditFamilyMissionReqType = {
  endDate: string,
  missionIconId?: string,
  missionId: string,
  missionName?: string,
  missionRule?: string,
  rewardAmount?: number,
  savingAmount?: number,
  startDate?: string,
};
export type GetFamilyMissionsReqType = {
  familyMemberConsumerId: string,
  limit: number,
  offset: number,
  missionStatusCategory: 'ACTIVE' | 'CLOSED',
};
export type GetFamilyMissionsResType = {
  familyMissions: {
    endDate: string,
    familyHeadConsumerId: string,
    familyMemberConsumerId: string,
    initiateRewardTimestamp: string,
    lastReminderTimestamp: string,
    missionIconId: string,
    missionId: string,
    missionName: string,
    missionRule: string,
    missionStatus:
      | 'ACHIEVED'
      | 'NOT_ACHIEVED'
      | 'NOT_STARTED'
      | 'REJECTED'
      | 'REWARDED'
      | 'REWARD_FAILED'
      | 'REWARD_INITIATED'
      | 'STARTED',
    missionStatusCategory: 'ACTIVE' | 'CLOSED',
    missionType: string,
    missionTypeCategory: 'GENERIC' | 'SAVING',
    rewardAmount: number,
    rewardProcessStatusCode: string,
    rewardProcessStatusDescription: string,
    rewardTransactionRequestId: string,
    savingAmount: number,
    startDate: string,
  }[],
  totalMissionsCount: number,
};
export type AddfamilyMissionsCommentReqType = {
  comment: string,
  missionId: string,
};
export type MarkMissionAsAchieveReqType = {
  missionId: string,
};

export type GetFamilyMembersMissionsCountReqType = {
  missionTypeCategory: FamilyMission['missionTypeCategory'],
};

export type AddfamilyMissionsCommentResType = {};
export type FamilyMembersMissionsCountResType = {
  maxActiveMissionsCount: number,
  memberMissionCounts: Record<string, number>,
};

export type MarkMissionAsAchieveResType = {};

export type GetFamilyMissionsDetailReqType = {
  missionId: string,
};
export type GetFamilyMissionsProofResType = {
  familyHeadConsumerId: string,
  familyMemberConsumerId: string,
  isRequestedVersionLatest: boolean,
  missionId: string,
  proofOfAchievementContent: string,
  proofOfAchievementFileName: string,
  proofOfAchievementFileType: string,
  proofOfAchievementLastUpdateTimestamp: Date,
  proofOfAchievementReference: string,
};
export type GetFamilyMissionsProofReqType = {
  missionId: string,
  proofOfAchievementReferenceId: string,
};
export type GetFamilyMissionsDetailResType = {
  comments: Comment[],
  familyMission: FamilyMission,
  proofOfAchievement: ProofOfAchievement,
};

export type Comment = {
  comment: string,
  commentTimestamp: Date,
  familyHeadConsumerId: string,
  familyMemberConsumerId: string,
  missionId: string,
  senderType: string,
};

export type FamilyMission = {
  endDate: string,
  familyHeadConsumerId: string,
  familyMemberConsumerId: string,
  initiateRewardTimestamp?: Date,
  lastReminderTimestamp?: Date,
  missionIconId?: string,
  missionId: string,
  missionName?: string,
  missionRule?: string,
  missionStatus:
    | 'ACHIEVED'
    | 'NOT_ACHIEVED'
    | 'NOT_STARTED'
    | 'REJECTED'
    | 'REWARDED'
    | 'REWARD_FAILED'
    | 'REWARD_INITIATED'
    | 'STARTED',
  missionStatusCategory: 'ACTIVE' | 'CLOSED',
  missionType: string,
  missionTypeCategory: 'GENERIC' | 'SAVING',
  rewardAmount: number,
  rewardProcessStatusCode?: string,
  rewardProcessStatusDescription?: string,
  rewardTransactionRequestId?: string,
  savingAmount?: number,
  startDate: string,
};

export type ProofOfAchievement = {
  familyHeadConsumerId: string,
  familyMemberConsumerId: string,
  missionId: string,
  proofOfAchievementFileName: string,
  proofOfAchievementFileType: string,
  proofOfAchievementLastUpdateTimestamp: Date,
  proofOfAchievementReference: string,
};

export type GenericFamilyMissionResType = {
  familyMemberConsumerId?: string,
  familyMission?: FamilyMission,
  responseStatusCode:
    | 'CALLER_IS_NOT_HEAD_FOR_THIS_CHILD'
    | 'FAMILY_MISSION_TYPE_LIMIT_EXCEEDED'
    | 'CHILD_DEFAULT_WALLET_IS_NOT_ACTIVE'
    | 'CHILD_PARTY_IS_NOT_ACTIVE'
    | 'SUCCESS',
  responseStatusDescription: string,
};

export type CreateFamilyMissionResType = {
  familyMissions: GenericFamilyMissionResType[],
};
export type EditFamilyMissionResType = GenericFamilyMissionResType;
export type UpdateAutoTopupResType = {};

export type DeleteAutoTopupReqType = {};

export type DeleteAutoTopupResType = {};
export type SendRewardFamilyReqType = {
  missionId: string,
};
export type SendRewardFamilyResType = {
  transactionReferenceId: string,
};

export type ValidateRewardFamilyReqType = {
  missionId: string,
};

export type ValidateRewardFamilyResType = {
  fees: FamilyTopupValidateFeesType[],
};

export type rejectMemberMissionReqType = {
  missionId: string,
};

export type RejectMemberMissionResType = {};

export type UpdateFamilyMissionReqType = {
  endDate: Date,
  missionId: string,
  missionName: string,
  missionRule: string,
  rewardAmount: number,
  savingAmount: number,
  startDate: Date,
};

export type UpdateFamilyMissionResType = {};

export type UpdateProofOfAchievementReqType = {
  missionId: string,
  proofOfAchievementContent: string,
  proofOfAchievementFileName: string,
  proofOfAchievementFileType: string,
};
export type UpdateProofOfAchievementResType = {
  proofOfAchievementLastUpdateTimestamp: Date,
  proofOfAchievementReference: string,
};

export type DeleteProofOfAchievementReqType = {
  missionId: string,
};
export type DeleteProofOfAchievementResType = {};

export type RewardReminderReqType = {
  missionId: string,
};

export type RewardReminderResType = {};

export type GetFamilyRequestDetailsResType = {
  profilePicture: string,
  statusCategory: string,
  createDateTime: string,
  id: string,
  lastUpdateDateTime: string,
  lastUpdateReason: string,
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
