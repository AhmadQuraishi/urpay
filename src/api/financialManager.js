//@flow

import type {APIHeaderType} from '../util/types';
import FinancialManagerMapping from './financialManager.mapping';
import type {
  getAggregatedBalancessDataReqType,
  getAggregatedLiabilitiesDataReqType,
  getAnalyticsDataReqType,
  getConnectedAccountsReqType,
  getTransactionsListReq,
  getTransactionsLookUpReq,
  getTransactionDetailsReq,
} from './financialManager.types';
import type {APIConstantsInterface} from './_constants.types';
import {Util} from '../util';

class FinancialManager extends FinancialManagerMapping {
  CallAPI: any;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: any, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getAggregatedBalancessData(
    req: getAggregatedBalancessDataReqType
  ): any {
    const FUNCTION_URL =
      'v1/open-banking/ais/tpp/financial-manager/aggregated-balances';
    const requestData = this.getAggregatedBalancessDataReq(req);
    const msgRqHdr: APIHeaderType = {};
    this.getLogoOpenBanking();
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FINANCIALMANAGER,
        },
        requestData,
        msgRqHdr,
        requestData
      );
      // const response = aggregatedBalancessData;
      return Promise.resolve(this.aggregatedBalancessDataRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getConnectedAccountsList(req: getConnectedAccountsReqType): any {
    const FUNCTION_URL = 'v1/open-banking/ais/tpp/connected-accounts/list';
    const requestData = this.getConnectedAccountsDataReq(req);
    const msgRqHdr: APIHeaderType = {};
    this.getLogoOpenBanking();
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FINANCIALMANAGER,
        },
        {},
        msgRqHdr,
        requestData
      );
      // const response = connectedAccountsList;
      return Promise.resolve(this.getConnectedAccountsDataRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getAggregatedLiabilitiesData(
    req: getAggregatedLiabilitiesDataReqType
  ): any {
    const FUNCTION_URL =
      'v1/open-banking/ais/tpp/financial-manager/aggregated-liabilities';
    const requestData = this.getAggregatedLiabilitiesDataReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FINANCIALMANAGER,
        },
        {},
        msgRqHdr,
        requestData
      );
      // const response = aggregatedLiabilitiesData;
      return Promise.resolve(this.aggregatedLiabilitiesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLiabilitiesDetailsData(req: getLiabilitiesDetailsDataReqType): any {
    const FUNCTION_URL =
      'v1/open-banking/ais/tpp/financial-manager/liabilities';
    const requestData = this.getLiabilitiesDetailsDataReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      this.getLogoOpenBanking();
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FINANCIALMANAGER,
        },
        {},
        msgRqHdr,
        requestData
      );
      // const response = liabilitiesDetailsData;
      return Promise.resolve(this.liabilitiesDetailsDataRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getAnalyticsData(req: getAnalyticsDataReqType): any {
    const FUNCTION_URL = 'v1/open-banking/ais/tpp/financial-manager/analytics';
    const requestData = this.getAnalyticsDataReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FINANCIALMANAGER,
        },
        requestData,
        msgRqHdr,
        {}
      );
      // const response = analyticsData;
      return Promise.resolve(this.getAnalyticsDataRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getAgreegatedTransationsList(req: getTransactionsListReq): any {
    const FUNCTION_URL = 'v1/open-banking/ais/tpp/aggregated-transactions/list';
    const requestData = this.getAgreegatedTransationsListReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      this.getLogoOpenBanking();
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FINANCIALMANAGER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(
        this.getAgreegatedTransationsListDataRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTransationsLookupList(req: getTransactionsLookUpReq): any {
    // Available values : OB_CARD_INSTRUMENT_SCHEMA_NAME, OB_PAYMENT_MODE, OB_SUB_TRANSACTION_TYPE, OB_TRANSACTION_TYPE
    // Example : OB_TRANSACTION_TYPE
    const FUNCTION_URL = `v1/open-banking/ais/tpp/aggregated-transactions/Lookup-list/${req?.lookupGroupType}`;
    const requestData = {};
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FINANCIALMANAGER,
        },
        {},
        msgRqHdr,
        requestData
      );
      // const response = sampleTransactionsData;
      return Promise.resolve(this.getTransationsLookupListDataRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTransationDetails(req: getTransactionDetailsReq): any {
    // Available values : OB_CARD_INSTRUMENT_SCHEMA_NAME, OB_PAYMENT_MODE, OB_SUB_TRANSACTION_TYPE, OB_TRANSACTION_TYPE
    // Example : OB_TRANSACTION_TYPE
    const FUNCTION_URL = `v1/open-banking/ais/tpp/aggregated-transactions/${req?.transactionId}`;
    const requestData = {};
    const msgRqHdr: APIHeaderType = {};
    try {
      this.getLogoOpenBanking();
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FINANCIALMANAGER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getTransationDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLogoOpenBanking() {
    if (Object.keys(this.openBankingLogo).length) return;
    try {
      const response = Util.Functions.getRemoteValue(
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.OPEN_BANKING_LOGO
      );
      this.openBankingLogo = JSON.parse(response)?.pasp || {};
      return;
    } catch (e) {
      console.log('logo Error', e);
    }
  }
}

export default FinancialManager;
