// @flow
import FamilyMapping from './family.mapping';
import type {APIConstantsInterface} from './_constants.types';
import {
  CreateFamilyRequestResType,
  CreateFamilyRequestReqType,
  EditFamilyRequestResType,
  EditFamilyRequestReqType,
  GetFamilyMissionsReqType,
  SendRewardFamilyReqType,
  SendRewardFamilyResType,
  ValidateRewardFamilyReqType,
  ValidateRewardFamilyResType,
  rejectMemberMissionReqType,
  RejectMemberMissionResType,
  EditFamilyMissionResType,
  EditFamilyMissionReqType,
  DeleteProofOfAchievementResType,
  DeleteProofOfAchievementReqType,
  DeleteFamilyMissionReqType,
  DeleteFamilyMissionResType,
} from './family.types';
import type {
  MoneyRequestListInquiryReqType,
  MoneyRequestUpdateReqType,
} from './moneyRequest.types';
import type {APIHeaderType} from '../util/types';
import type {
  FamilyProfileManageReqType,
  FamilyTopupValidateReqType,
  GetFamilyMemberPermissionsReqType,
  GetFamilyMemberPermissionsResType,
  CreateAutoTopupReqType,
  CreateAutoTopupResType,
  GetAutoTopupsReqType,
  GetAutoTopupsResType,
  GetFamilyPermissionsReqType,
  GetFamilyPermissionsResType,
  GetFamilyRequestsReqType,
  GetFamilyRequestsResType,
  UpdateFamilyMemberKYCReqType,
  UpdateFamilyMemberKYCResType,
  UpdateFamilyMemberStatusReqType,
  UpdateFamilyMemberStatusResType,
  UpdateFamilyPermissionsReqType,
  UpdateFamilyPermissionsResType,
  UpdateFamilyRequestReqType,
  ValidateAutoTopupResType,
  CreateFamilyMissionReqType,
  CreateFamilyMissionResType,
  FamilyProfileManageResType,
  GetFamilyMissionsResType,
  GetFamilyMissionsDetailResType,
  GetFamilyMissionsDetailReqType,
  AddfamilyMissionsCommentReqType,
  AddfamilyMissionsCommentResType,
  GetFamilyMissionsProofReqType,
  GetFamilyMissionsProofResType,
  MarkMissionAsAchieveReqType,
  MarkMissionAsAchieveResType,
  UpdateFamilyMissionResType,
  UpdateFamilyMissionReqType,
  UpdateProofOfAchievementReqType,
  UpdateProofOfAchievementResType,
  RewardReminderReqType,
  CreateVerifyMobileFamilyReqType,
  CreateVerifyMobileFamilyResType,
  CreateARBFamilyRequestReqType,
  CreateFamilyProspectRelationRequestReqType,
  CreateFamilyProspectRelationRequestResType,
  CreateFamilyProspectRequestReqType,
  UpdateProspectFamilyKycReqType,
  UpdateProspectFamilyKycResType,
  FamilyMission,
  FamilyMembersMissionsCountResType,
} from './family.types';
import type {AutoTopupModalContextData} from '../container/parentControlDashboard/autoTopup/autoTopupModal';

import {CallAPITypes} from 'urpay/types';

class Family extends FamilyMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async createFamilyRequest(
    req: CreateFamilyRequestReqType
  ): CreateFamilyRequestResType {
    const FUNCTION_URL = 'v1/family-requests/create';
    const requestData = this.createFamilyRequestReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createFamilyRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createARBFamilyRequest(
    req: CreateARBFamilyRequestReqType
  ): CreateFamilyRequestResType {
    const FUNCTION_URL = 'v1/arb-family/family-requests';
    const requestData = this.createARBFamilyRequestReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createFamilyRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createFamilyProspectRelationRequest(
    req: CreateFamilyProspectRelationRequestReqType
  ): Promise<CreateFamilyProspectRelationRequestResType> {
    const FUNCTION_URL = 'v1/wallets/family-prospect/relation';
    const requestData = this.createFamilyProspectRelationRequestReq(req);
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        {}
      );
      return Promise.resolve(
        this.createFamilyProspectRelationRequestRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createFamilyProspectRequest(
    req: CreateFamilyProspectRequestReqType
  ): Promise<CreateFamilyRequestResType> {
    const FUNCTION_URL = 'v1/wallets/family-prospect';
    const requestData = this.createFamilyProspectRequestReq(req);
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        {}
      );
      return Promise.resolve(this.createFamilyRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createVerifyMobileFamilyRequest(
    req: CreateVerifyMobileFamilyReqType
  ): CreateVerifyMobileFamilyResType {
    const FUNCTION_URL = 'v1/family-requests/verify-mobile/create';
    const requestData = this.createVerifyMobileFamilyReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createVerifyMobileFamilyRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async EditFamilyRequest(
    req: EditFamilyRequestReqType
  ): EditFamilyRequestResType {
    const FUNCTION_URL = 'v1/family-requests/';
    const requestData = this.editFamilyRequestReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.editFamilyRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async sendFamilyRewardRequest(
    req: SendRewardFamilyReqType
  ): Promise<SendRewardFamilyResType> {
    const FUNCTION_URL = 'v1/family-missions/reward';
    const requestData = this.sendFamilyRewardReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.sendFamilyRewardRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async rejectFamilyMemberRewardRequest(
    req: rejectMemberMissionReqType
  ): Promise<RejectMemberMissionResType> {
    const FUNCTION_URL = 'v1/family-missions/reject';
    const requestData = this.rejectFamilyMemberRewardReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.rejectFamilyMemberRewardRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateFamilyRewardRequest(
    req: ValidateRewardFamilyReqType
  ): Promise<ValidateRewardFamilyResType> {
    const FUNCTION_URL = 'v1/family-missions/reward/validate';
    const requestData = this.validateFamilyRewardReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateFamilyRewardRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFamilyRequests(
    req: GetFamilyRequestsReqType
  ): GetFamilyRequestsResType {
    const FUNCTION_URL = 'v1/consumers/family-requests';

    const requestData = this.getFamilyRequestsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        req?.invalidateCache
      );
      return Promise.resolve(this.getFamilyRequestsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateFamilyRequest(req: UpdateFamilyRequestReqType): any {
    const FUNCTION_URL = `v1/consumers/family-requests/${req.familyRequestId}/update`;

    const requestData = this.updateFamilyRequestReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateFamilyRequestRes(response));
    } catch (e) {
      Promise.reject(e);
      return e;
    }
  }

  async familyTopupValidate(req: FamilyTopupValidateReqType): any {
    const FUNCTION_URL = 'v1/topups/family-topup/validate';

    const requestData = this.familyTopupValidateReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.familyTopupValidateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async familyTopupExecute(req: UpdateFamilyRequestReqType): any {
    const FUNCTION_URL = 'v1/topups/family-topup/execute';

    const requestData = this.familyTopupExecuteReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.familyTopupExecuteRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async familyProfileDetailsInquiry(
    req: any,
    includeAutoTopup?: boolean = true
  ): any {
    const FUNCTION_URL = `v1/consumers/family-profile?includeAutoTopup=${includeAutoTopup.toString()}`;

    const requestData = this.familyProfileDetailsInquiryReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.familyProfileDetailsInquiryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateFamilyMemberKYC(
    req: UpdateFamilyMemberKYCReqType
  ): UpdateFamilyMemberKYCResType {
    const FUNCTION_URL = 'v1/consumers/family-member/kyc';
    const requestData = this.updateFamilyMemberKYCReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateFamilyMemberKYCRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateProspectFamilyKyc(
    req: UpdateProspectFamilyKycReqType
  ): Promise<UpdateProspectFamilyKycResType> {
    const FUNCTION_URL = `v1/family-prospects/${req.dependentProspectId}/kyc`;
    const requestData = this.updateProspectFamilyKycReq(req);
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        {}
      );
      return Promise.resolve(this.updateProspectFamilyKycRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFamilyPermissions(
    req: GetFamilyPermissionsReqType
  ): Promise<GetFamilyPermissionsResType> {
    const FUNCTION_URL = `v1/consumers/family/${req.familyMemberId}/permissions`;
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        {},
        msgRqHdr
      );
      return Promise.resolve(this.getFamilyPermissionsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateFamilyPermissions(
    req: UpdateFamilyPermissionsReqType
  ): Promise<UpdateFamilyPermissionsResType> {
    const FUNCTION_URL = `v1/consumers/family/${req.familyMemberId}/permissions`;
    const requestData = this.updateFamilyPermissionsReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateFamilyPermissionsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateFamilyStatusMember(
    req: UpdateFamilyMemberStatusReqType
  ): Promise<UpdateFamilyMemberStatusResType> {
    const FUNCTION_URL = `v1/consumers/family-members/${req.familyMemberConsumerId}/wallets/status`;
    const requestData = this.updateFamilyMemberStatusReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateFamilyMemberStatusRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFamilyMemberPermissions(
    req: GetFamilyMemberPermissionsReqType
  ): Promise<GetFamilyMemberPermissionsResType> {
    const FUNCTION_URL = 'v1/consumers/family-member/permissions';
    const requestData = this.getFamilyMemberPermissionsReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        req.invalidateCache
      );
      return Promise.resolve(this.getFamilyMemberPermissionsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateAutoTopup(
    req: AutoTopupModalContextData
  ): Promise<ValidateAutoTopupResType> {
    const FUNCTION_URL = 'v1/family/auto-topups/validate';
    const requestData = this.validateAutoTopupReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateAutoTopupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createAutoTopup(
    req: AutoTopupModalContextData
  ): Promise<CreateAutoTopupResType> {
    const FUNCTION_URL = 'v1/family/auto-topups';
    const requestData = this.createAutoTopupReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createAutoTopupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getAutoTopups(
    req: GetAutoTopupsReqType
  ): Promise<GetAutoTopupsResType> {
    const FUNCTION_URL = `v1/family/auto-topups?familyMemberId=${
      req.familyMemberId
    }&limit=${req.limit ?? 10}&offset=${req.offset ?? 0}`;
    const requestData = this.getAutoTopupsReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getAutoTopupsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateAutoTopup(
    req: AutoTopupModalContextData
  ): Promise<GetAutoTopupsResType> {
    const FUNCTION_URL = `v1/family/auto-topups/${req.id}`;
    const requestData = this.updateAutoTopupReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateAutoTopupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deleteAutoTopup(
    req: AutoTopupModalContextData
  ): Promise<GetAutoTopupsResType> {
    const FUNCTION_URL = 'v1/topups/family-auto-topups';
    const requestData = this.deleteAutoTopupReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.deleteAutoTopupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async familyProfileManage(
    req: FamilyProfileManageReqType
  ): Promise<FamilyProfileManageResType> {
    const FUNCTION_URL = `v1/family-profile/family-members/${req.familyMemberId}/manage`;
    const requestData = this.familyProfileManageReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.familyProfileManageRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createFamilyMission(
    req: CreateFamilyMissionReqType
  ): Promise<CreateFamilyMissionResType> {
    const FUNCTION_URL = 'v1/family-missions';
    const requestData = this.CreateFamilyMission(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.CreateFamilyMissionRes(response));
    } catch (e) {
      return e;
    }
  }

  async deleteFamilyMission(
    req: DeleteFamilyMissionReqType
  ): Promise<DeleteFamilyMissionResType> {
    const FUNCTION_URL = 'v1/family-missions';
    const requestData = this.DeleteFamilyMission(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.DeleteFamilyMissionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async editFamilyMission(
    req: EditFamilyMissionReqType
  ): Promise<EditFamilyMissionResType> {
    const FUNCTION_URL = 'v1/family-missions';
    const requestData = this.EditFamilyMissionReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.EditFamilyMissionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFamilyMissions(
    req: GetFamilyMissionsReqType
  ): Promise<GetFamilyMissionsResType> {
    let FUNCTION_URL = `v1/family-missions?familyMemberConsumerId=${
      req?.familyMemberConsumerId
    }&limit=${req.limit ?? 10}&offset=${req.offset ?? 0}`;
    if (req?.missionStatusCategory) {
      FUNCTION_URL = `v1/family-missions?familyMemberConsumerId=${
        req?.familyMemberConsumerId
      }&limit=${req.limit ?? 10}&offset=${
        req.offset ?? 0
      }&missionStatusCategory=${req?.missionStatusCategory}`;
    }
    const requestData = this.getFamilyMissionReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        true
      );
      return Promise.resolve(this.getFamilyMissionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getMissionProof(
    req: GetFamilyMissionsProofReqType
  ): Promise<GetFamilyMissionsProofResType> {
    const FUNCTION_URL = `v1/family-missions/${req.missionId}/document/${req.proofOfAchievementReferenceId}`;
    const requestData = this.getMissionProofReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getMissionProofRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getMissionsById(
    req: GetFamilyMissionsDetailReqType
  ): Promise<GetFamilyMissionsDetailResType> {
    const FUNCTION_URL = `v1/family-missions/${req?.missionId}`;
    const requestData = this.getMissionByIdReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getMissionByIdRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async AddfamilyMissionsComment(
    req: AddfamilyMissionsCommentReqType
  ): Promise<AddfamilyMissionsCommentResType> {
    const FUNCTION_URL = 'v1/family-missions/comment';
    const requestData = this.AddfamilyMissionsCommentreq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.AddfamilyMissionsCommentRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getFamilyMembersMissionsCount(
    req: Pick<FamilyMission, 'missionTypeCategory'>
  ): Promise<FamilyMembersMissionsCountResType> {
    const FUNCTION_URL = `v1/family-missions/count/${req.missionTypeCategory}`;
    const msgRqHdr = {};
    const requestData = this.getFamilyMembersMissionsCountReq(req);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getFamilyMembersMissionsCountRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async MarkMissionAsAchieve(
    req: MarkMissionAsAchieveReqType
  ): Promise<MarkMissionAsAchieveResType> {
    const FUNCTION_URL = 'v1/family-missions/achieve';
    const requestData = this.MarkMissionAsAchieveReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.MarkMissionAsAchieveRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async updateMission(
    req: UpdateFamilyMissionReqType
  ): Promise<UpdateFamilyMissionResType> {
    const FUNCTION_URL = 'v1/family-missions';
    const requestData = this.UpdateFamilyMissionReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.UpdateFamilyMissionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async DeleteProofOfAchievementRequest(
    req: DeleteProofOfAchievementReqType
  ): DeleteProofOfAchievementResType {
    const FUNCTION_URL = 'v1/family-missions/document';
    const requestData = this.DeleteProofOfAchievementReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.DeleteProofOfAchievementRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async UpdateProofOfAchievementRequest(
    req: UpdateProofOfAchievementReqType
  ): Promise<UpdateProofOfAchievementResType> {
    const FUNCTION_URL = 'v1/family-missions/document';
    const requestData = this.UpdateProofOfAchievementReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.UpdateProofOfAchievementRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async RewardReminder(
    req: RewardReminderReqType
  ): Promise<RewardReminderResType> {
    const FUNCTION_URL = 'v1/family-missions/reward/reminder';
    const requestData = this.RewardReminderReq(req);
    const msgRqHdr: * = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.RewardReminderRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getFamilyRequestsDetails(req) {
    const FUNCTION_URL = `v1/consumers/family-requests/${req.familyRequestId}`;

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FAMILY,
        },
        msgRqHdr,
        {},
        req?.invalidateCache
      );
      return Promise.resolve(this.getFamilyRequestsDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Family;
