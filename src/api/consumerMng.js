// @flow

import ConsumerMngMapping from './consumerMng.mapping';
import type { APIHeaderType } from '../util/types';
import type {
  AddressUpdateReqType,
  GetConsumerDetailsReqType,
  GetConsumerProfileDisplayDetailsReqType,
  GetConsumerIdRenewalReqType,
  GetYakeenEligibilityReqType,
  GetYakeenEligibilityResType,
  UpdateYakeenUserInformationReqType,
  UpdateYakeenUserInformationResType,
  GetWalletConsumedLimitReqType,
  UpdateProfileDetailsReqType,
  UpdateConsumerMobileTahaqoqReqType,
} from './consumerMng.types';
import type { APIConstantsInterface } from './_constants.types';

import { CallAPITypes } from 'urpay/types';
import type { GetWalletConsumedLimitResType } from './consumerMng.types';
import type {
  GetNationalAddressControllersTransformed,
  UpgradeConsumerRulesReqType,
} from './consumerMng.types';
import AppContext from 'urpay/utils/AppContext';
import { Util } from '../util/index.ts';
import type { ResponseWrapper } from '../types/utils/index.ts';
import type { UserAddressType } from 'urpay/redux/types';
import type { APIResponseT, APIResponseType } from './index.types.ts';

class ConsumerMng extends ConsumerMngMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getYakeenEligibility(
    req: GetYakeenEligibilityReqType
  ): Promise<{ body: GetYakeenEligibilityResType } & APIResponseType> {
    const FUNCTION_URL = 'v1/yakeen/yakeen-information/eligibility';
    const requestData = this.getYakeenEligibilityReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData,
        { timeout: Util.RemoteConfig.getGeneralTimeout() },
        false,
        {
          staleTime: 0,
        }
      );
      return Promise.resolve(this.getYakeenEligibilityRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateYakeenUserInformation(
    req: UpdateYakeenUserInformationReqType
  ): Promise<{ body: UpdateYakeenUserInformationResType } & APIResponseType> {
    const FUNCTION_URL = `v1/yakeen/${req.consumerId}/yakeen-information/update`;
    const requestData = this.updateYakeenUserInformationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateYakeenUserInformationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getConsumerDetails(req: GetConsumerDetailsReqType): any {
    let FUNCTION_URL = `v1/consumers/${req.consumerId}`;
    if (req.calculatePendingRequests) {
      FUNCTION_URL = `v1/consumers/${req.consumerId}?calculatePendingRequests=${req.calculatePendingRequests}`;
    }
    if (req.timestamp) {
      let timestampParam = 'timestamp=' + req.timestamp;
      if (FUNCTION_URL.includes('?')) {
        timestampParam = '&' + timestampParam;
      } else {
        timestampParam = '?' + timestampParam;
      }
      FUNCTION_URL += timestampParam;
    }
    const requestData = {};
    let msgRqHdr: APIHeaderType = {};
    if (req?.invalidateCache) {
      msgRqHdr = {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache',
        Expires: 0,
      };
    }

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        req?.invalidateCache
      );
      const result = this.getConsumerDetailsRes(response);
      if (!result.withError) {
        AppContext.put(
          Util.Constants.APP_CONTEXT.CONSUMER_DETAILS,
          result.body,
          true
        );
      }
      return Promise.resolve(result);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getConsumerProfileDisplayDetails(
    req: GetConsumerProfileDisplayDetailsReqType
  ): any {
    const FUNCTION_URL = 'v2/consumers/display-profile';

    const requestData = this.getConsumerProfileDisplayDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(
        this.getConsumerProfileDisplayDetailsRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeConsumerIdRenewal(req: GetConsumerIdRenewalReqType): any {
    const FUNCTION_URL = 'v1/consumers/id-renewal/execute';

    const requestData = this.executeConsumerIdRenewalReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.executeConsumerIdRenewalRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeConsumerKidIdRenewal(req: GetConsumerIdRenewalReqType): any {
    const FUNCTION_URL = 'v1/consumers/id-renewal/execute';

    const requestData = this.executeConsumerKidIdRenewalReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.executeConsumerIdRenewalRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeVisitorIdRenewal(): any {
    const FUNCTION_URL = 'v1/consumers/id-expiry/update';

    const requestData = { action: 'UPDATE_ID_EXPIRY' };

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData
      );
      return Promise.resolve(this.executeConsumerIdRenewalRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateProfileSettings(req: UpdateProfileDetailsReqType): any {
    const FUNCTION_URL = `v1/consumers/${req.consumerId}/profile`;

    const requestData = this.updateProfileDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateProfileDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getWalletConsumedLimit(
    req: GetWalletConsumedLimitReqType
  ): GetWalletConsumedLimitResType {
    const FUNCTION_URL = `v1/wallets/${req.walletId}/limits`;

    const requestData = this.getWalletConsumedLimitReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        true
      );
      return Promise.resolve(this.getWalletConsumedLimitRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getNationalAddressControllersInquiry(): Promise<
    ResponseWrapper<GetNationalAddressControllersTransformed | null>
  > {
    const FUNCTION_URL = 'v1/consumers/national-address/controllers';

    try {
      const response = await this.CallAPI('get', {
        url: FUNCTION_URL,
        type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
      });
      return Promise.resolve(this.getNationalAddressControllersRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async GetUserAddress(req: {
    consumerId: string,
  }): Promise<ResponseWrapper<UserAddressType>> {
    const FUNCTION_URL = `v1/parties/${req.consumerId}/address`;

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr
      );
      return Promise.resolve(this.getUserAddressRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AddressUpdate(req: AddressUpdateReqType): any {
    const FUNCTION_URL = `v1/parties/${req.consumerId}/address`;

    const requestData = this.addressUpdateReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.addressUpdateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async upgradeConsumerRules(req: upgradeConsumerRulesReqType): any {
    let FUNCTION_URL = `v4/consumers/tier/upgrade-rules`;

    const requestData = this.upgradeConsumerRulesReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.upgradeConsumerRulesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateConsumerMobileTahaqoq(
    req: UpdateConsumerMobileTahaqoqReqType
  ): any {
    const FUNCTION_URL = 'v1/consumers/tahaqoq/mobile';

    const requestData = this.updateConsumerMobileTahaqoqReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateConsumerMobileTahaqoqRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default ConsumerMng;
