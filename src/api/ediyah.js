//@flow
import type {APIHeaderType, APIResponseType} from '../util/types';
import EdiyahMapping from './ediyah.mapping';
import type {
  CreateEdiyahFixedAmountGroupReqType,
  CreateEdiyahRandomAmountGroupReqType,
  AssignRandomEdiyahToMemberReqType,
  ValidateGroupRulesAndWalletBalancesReqType,
  GetEdiyahGroupsReqType,
  GetGroupEdiyahsReqType,
  GetSeasonDetailsReqType,
  CreateEdiyahFixedAmountGroupResType,
  CreateEdiyahRandomAmountGroupResType,
  AssignRandomEdiyahToMemberResType,
  ValidateGroupRulesAndWalletBalancesResType,
  GetEdiyahGroupsResType,
  GetGroupEdiyahsResType,
  GetSeasonDetailsResType,
  UpdateEdiyahIsClaimableStatusReqType,
  getCampaignRegionsReqType,
  getARRegionLocationsReqType,
  claimARBoxReqType,
  GenerateClaimedPromoCodeReqType,
  GenerateClaimedPromoCodeResType,
} from './ediyah.types';
import {Util} from 'urpay/utils';
import type {APIConstantsInterface} from './_constants.types';
import {
  getArCampaignEligibilityReqType,
  GetPartyIdsListByMobilesReqType,
} from './ediyah.types';

import {CallAPITypes} from 'urpay/types';

class Ediyah extends EdiyahMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async createEdiyahFixedAmountGroup(
    req: CreateEdiyahFixedAmountGroupReqType
  ): any {
    const FUNCTION_URL = `v1/ediyah/fixed-amount-group/create`;
    const requestData = this.createEdiyahFixedAmountGroupReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createEdiyahFixedAmountGroupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createEdiyahRandomAmountGroup(
    req: CreateEdiyahRandomAmountGroupReqType
  ): any {
    const FUNCTION_URL = `v1/ediyah/random-amount-group/create`;
    const requestData = this.createEdiyahRandomAmountGroupReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createEdiyahRandomAmountGroupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async assignRandomEdiyahToMember(
    req: AssignRandomEdiyahToMemberReqType
  ): any {
    const FUNCTION_URL = `v1/ediyah/party/random-ediyah/assign`;
    const requestData = this.assignRandomEdiyahToMemberReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.assignRandomEdiyahToMemberRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateGroupRulesAndWalletBalances(
    req: ValidateGroupRulesAndWalletBalancesReqType
  ): any {
    const FUNCTION_URL = `v1/ediyah/group-rules/validate`;
    const requestData = this.validateGroupRulesAndWalletBalancesReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(
        this.validateGroupRulesAndWalletBalancesRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getEdiyahGroups(req: GetEdiyahGroupsReqType): any {
    const FUNCTION_URL = `v1/ediyah/seasons/${req.seasonId}/parties/getEdiyahGroups`;
    const requestData = this.getEdiyahGroupsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getEdiyahGroupsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getGroupEdiyahs(req: GetGroupEdiyahsReqType): any {
    const FUNCTION_URL = `v1/ediyah/groups/${req.groupId}/parties/getGroupEdiyahs`;
    const requestData = this.getGroupEdiyahsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getGroupEdiyahsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getSeasonDetails(req: GetSeasonDetailsReqType): any {
    const FUNCTION_URL = `v1/ediyah/getSeasonDetails`;
    const requestData = this.getSeasonDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getSeasonDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPartyIdsListByMobiles(req: GetPartyIdsListByMobilesReqType): any {
    const FUNCTION_URL = `v1/consumers/mobiles`;
    const requestData = this.getPartyIdsListByMobilesReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getPartyIdsListByMobilesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateEdiyahIsClaimableStatus(
    req: UpdateEdiyahIsClaimableStatusReqType
  ): any {
    const FUNCTION_URL = 'v1/ediyah/isclaimable/update';
    const requestData = this.updateEdiyahIsClaimableStatusReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateEdiyahIsClaimableStatusRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCampaignRegions(req: getCampaignRegionsReqType): any {
    const FUNCTION_URL = `v1/ar-game/campaigns/${req.campaignId}/regions`;
    const requestData = this.getCampaignRegionsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getCampaignRegionsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getClaimedArGiftDetails(req): any {
    const FUNCTION_URL = `v1/ar-game/campaigns/${req.campaignId}/gift?limit=${
      req.limit ?? 1
    }&offset=${req.offset ?? 0}`;
    const requestData = {};
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getClaimedArGiftDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getARRegionLocations(req: getARRegionLocationsReqType): any {
    const FUNCTION_URL = `v1/ar-game/campaigns/${req.campaignId}/regions/${req.regionCode}/locations`;
    const requestData = this.getARRegionLocationsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getARRegionLocationsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async claimARBox(req: claimARBoxReqType): any {
    const FUNCTION_URL = `v1/ar-game/campaigns/${req.campaignId}/regions/${req.regionCode}/boxes/${req.boxId}`;
    const requestData = this.claimARBoxReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.claimARBoxRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getArCampaignEligibility(req: getArCampaignEligibilityReqType): any {
    const FUNCTION_URL = `v1/ar-game/campaigns/${req.campaignId}/eligibility`;
    // const requestData = this.getArCampaignEligibilityReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        {},
        msgRqHdr
        // requestData,
      );
      return Promise.resolve(this.getArCampaignEligibilityRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async generateClaimedPromoCode(
    req: GenerateClaimedPromoCodeReqType
  ): Promise<GenerateClaimedPromoCodeResType> {
    const FUNCTION_URL = `v1/consumers/claimed-promocode/generate`;
    const requestData = this.GenerateClaimedPromoCodeReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.GenerateClaimedPromoCodeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getActiveCampaign(): any {
    const FUNCTION_URL = `v1/ar-game/users/get-active-campaign`;
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.EDIYAH,
        },
        {},
        msgRqHdr
      );
      return Promise.resolve(this.getActiveCampaignRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Ediyah;
