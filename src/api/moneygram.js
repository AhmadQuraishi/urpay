import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import type { APIHeaderType } from '../util/types';
import type { APIConstantsInterface } from './_constants.types';
import MoneyGramMapping from './moneygram.mapping';
import type {
  AmendMoneygramReqType,
  CancelMoneygramReqType,
  ExcuteAMLTrnasactionCheckReqType,
  ExecuteMoneygramReqType,
  FeesInquiryReqType,
  GetMoneyGramBeneficiaryDynamicFieldsReqType,
  GetMoneyGramDetailsReqType,
  GetMoneyGramLookupReqType,
  getMoneyGramRewardsDetailsReqType,
  getMoneyGramRewardsRedemptionIDReqType,
  ResolveMoneygramReqType,
  ValidateMoneyGramTransferReqType,
} from './moneygram.types';

import { CallAPITypes } from 'urpay/types';
import {
  buildRemittanceEventData,
  REMITTANCE_DATA,
} from '../firebase/firebaseAnalytics/analyticApis';
import { getCacheData, putCacheData } from './utils/cacheData';

class Moneygram extends MoneyGramMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getMoneyGramAgentId(req) {
    const FUNCTION_URL = 'v1/unified/currency/mg/receiveAgentId';
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        req,
        {},
        {},
        {},
        { TTL: 60 * 24, enabled: true }
      );
      return this.getAgentIdRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMoneyGramBeneficiaryDynamicFields(
    req: GetMoneyGramBeneficiaryDynamicFieldsReqType
  ): any {
    const FUNCTION_URL = 'v1/beneficiaries/moneygram/fields';
    const requestData = this.getMoneyGramBeneficiaryDynamicFieldsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        {},
        {},
        { TTL: 60 * 24, enabled: true }
      );
      return Promise.resolve(
        this.getMoneyGramBeneficiaryDynamicFieldsRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMoneyGramLookup(req: GetMoneyGramLookupReqType): any {
    const FUNCTION_URL = 'v1/moneygram/lookup';
    const requestData = this.getMoneyGramLookupReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getMoneyGramLookupRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateMoneyGramTransfer(req: ValidateMoneyGramTransferReqType): any {
    const FUNCTION_URL = 'v1/transfers/moneygram/validate';
    const requestData = this.validateMoneyGramTransferReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateMoneyGramTransferRes(response, req));
    } catch (e) {
      analyticsService.logEvent(
        REMITTANCE_DATA.REMITTANCE_VALIDATION_FAILED,
        buildRemittanceEventData(req)
      );
      return Promise.reject(e);
    }
  }

  async executeMoneyGramTransfer(req: ExecuteMoneygramReqType): any {
    const FUNCTION_URL = 'v1/transfers/moneygram/execute';
    const requestData = this.executeMoneyGramReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.executeMoneyGramRes(response, req));
    } catch (e) {
      analyticsService.logEvent(
        REMITTANCE_DATA.REMITTANCE_EXECUTE_FAILED,
        buildRemittanceEventData(req)
      );
      return Promise.reject(e);
    }
  }

  async getMoneygramDetails(req: GetMoneyGramDetailsReqType): any {
    const FUNCTION_URL = `v1/consumers/wallets/${req.walletNum}/moneygram/transactions/${req.txnRefNum}`;

    const requestData = this.getMoneygramDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getMoneygramDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async canelMoneygram(req: CancelMoneygramReqType): any {
    const FUNCTION_URL = 'v1/transfers/moneygram/reverse';

    const requestData = this.cancelMoneygramReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.cancelMoneygramRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async amendMoneygram(req: AmendMoneygramReqType): any {
    const FUNCTION_URL = 'v1/transfers/moneygram/amend';

    const requestData = this.amendMoneygramReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.amendMoneygramRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async resolveMoneygram(req: ResolveMoneygramReqType): any {
    const FUNCTION_URL = 'v1/transfers/moneygram/additional-info';

    const requestData = this.resolveMoneygramReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.resolveMoneygramRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async resolveMoneygramV2(req: any): any {
    const FUNCTION_URL = 'v2/consumers/MG/additional-info';

    const requestData = this.resolveMoneygramReqV2(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.resolveMoneygramRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async feesInquiry(req: FeesInquiryReqType): any {
    const FUNCTION_URL = 'v1/moneygram/fees/inquiry';
    const requestData = this.feesInquiryReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.feesInquiryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async excuteAMLTrnasactionCheck(req: ExcuteAMLTrnasactionCheckReqType): any {
    const FUNCTION_URL = 'v4/transfers/aml/transaction-check';

    const cachedResponse = getCacheData(FUNCTION_URL, req);
    if (cachedResponse) {
      return cachedResponse;
    }

    const requestData = this.excuteAMLTrnasactionCheckReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      const amlResponse = this.excuteAMLTrnasactionCheckRes(response);
      putCacheData(FUNCTION_URL, req, amlResponse);
      return Promise.resolve(amlResponse);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async estimatePrice(req: any): any {
    const FUNCTION_URL = 'v1/moneygram/price-estimator';

    const requestData = this.estimatePriceReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },

        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.estimatePriceRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async estimatePriceV2(req: any): any {
    const FUNCTION_URL = 'v2/moneygram/price-estimator';
    const requestData = this.estimatePriceReqV2(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },

        {},
        msgRqHdr,
        requestData,
        {},
        true
      );
      return Promise.resolve(this.estimatePriceResV2(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async additionalInfoDetail(referenceId: string): any {
    const FUNCTION_URL = 'v1/transactions/mg-additional-info/' + referenceId;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        {}
      );
      return Promise.resolve(this.additionalInfoDetailRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMTOAdditionalInfo(
    referenceId: string,
    mtoType: string,
    beneficiaryId: string
  ): any {
    let FUNCTION_URL = `v1/consumers/mto/additional-info?mtoType=${mtoType}&referenceId=${referenceId}`;
    if (beneficiaryId) {
      FUNCTION_URL += `&beneficiaryId=${beneficiaryId}`;
    }
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr
      );
      return Promise.resolve(this.getMTOAdditionalInfoRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMoneyGramRewardsDetails(
    req: getMoneyGramRewardsDetailsReqType,
    invalidateCache = false
  ): any {
    const FUNCTION_URL = 'v1/transfers/reward/moneygram/campaign-details';
    const requestData = this.getMoneyGramRewardsDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData,
        null,
        invalidateCache
      );
      return Promise.resolve(this.getMoneyGramRewardsDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMoneyGramRewardsRedemptionID(
    req: getMoneyGramRewardsRedemptionIDReqType
  ): any {
    const FUNCTION_URL = 'v1/transfers/reward/moneygram/redemption';
    const requestData = this.getMoneyGramRewardsRedemptionIDReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getMoneyGramRewardsRedemptionIDRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Moneygram;
