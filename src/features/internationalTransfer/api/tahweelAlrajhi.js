
import getTestId from 'urpay/utils/getTestId';
import type {APIConstantsInterface} from '../../../api/_constants.types';
import type {APIHeaderType} from 'src/util/types';
import TahweelAlrajhiMapping from './tahweelAlrajhi.mapping';
import type {GetH2HBankBranchesListReqType} from './tahweelAlrajhi.types';
import {
  AmendH2HTransactionReq,
  GetH2HCountriesReqType,
  GetH2HCurrenciesReqType,
  GetH2HPaymentMethodsReqType,
  ValidateH2HTransferReqType,
} from './tahweelAlrajhi.types';

import {CallAPITypes} from 'src/types';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import { buildRemittanceEventData, REMITTANCE_DATA } from 'src/firebase/firebaseAnalytics/analyticApis';

class TahweelAlrajhi extends TahweelAlrajhiMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getH2HCountries(req: GetH2HCountriesReqType): any {
    const FUNCTION_URL = 'v1/h2h/international-transfers/countries';
    const requestData = this.getH2HCountriesReq(req);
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
      );
      return Promise.resolve(this.getH2HCountriesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getH2HCurrencies(req: GetH2HCurrenciesReqType): any {
    const FUNCTION_URL = `v1/h2h/international-transfers/country/${req.countryCode}/currencies`;
    const requestData = this.getH2HCurrenciesReq(req);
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
      );
      return Promise.resolve(this.getH2HCurrenciesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getH2HBanks(req: GetH2HCurrenciesReqType): any {
    const FUNCTION_URL = 'v1/h2h/international-transfers/banks';
    const requestData = this.getH2HBanksReq(req);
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
      );
      return Promise.resolve(this.getH2HBanksRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getH2HPaymentMethods(req: GetH2HPaymentMethodsReqType): any {
    const FUNCTION_URL = 'v1/h2h/international-transfers/payment-methods';
    const requestData = this.getH2HPaymentMethodsReq(req);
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
      );
      return Promise.resolve(this.getH2HPaymentMethodsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getH2HBankBranchesList(req: GetH2HBankBranchesListReqType): any {
    const FUNCTION_URL = 'v1/h2h/international-transfers/bank-branches';
    const requestData = this.getH2HBankBranchesListReq(req);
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
      );
      return Promise.resolve(this.getH2HBankBranchesListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getH2HOfflineFxRate(req: GetH2HBankBranchesListReqType): any {
    const FUNCTION_URL = 'v1/transfers/h2h/get-fx-offline-rate';
    const requestData = this.getH2HOfflineFxRateReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.getH2HOfflineFxRateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateH2HTransfer(req: ValidateH2HTransferReqType): any {
    const FUNCTION_URL = 'v1/transfers/h2h/validate';
    const requestData = this.validateH2HTransferReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.validateH2HTransferRes(response,req));
    } catch (e) {
         analyticsService.logEvent(
        REMITTANCE_DATA.REMITTANCE_VALIDATION_FAILED,
        buildRemittanceEventData(req)
      );
      return Promise.reject(e);
    }
  }

  async executeH2HTransfer(req: ValidateH2HTransferReqType): any {
    const FUNCTION_URL = 'v1/transfers/h2h/execute';
    const requestData = this.executeH2HTransferReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.executeH2HTransferRes(response,req));
    } catch (e) {
         analyticsService.logEvent(
        REMITTANCE_DATA.REMITTANCE_EXECUTE_FAILED,
        buildRemittanceEventData(req)
      );
      return Promise.reject(e);
    }
  }

  async getH2HPriceEstimate(req: GetH2HBankBranchesListReqType): any {
    const FUNCTION_URL = 'v1/transfers/h2h/get-h2h-price-estimate';
    const requestData = this.getH2HPriceEstimateReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.getH2HPriceEstimateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async amendH2HTransaction(req: AmendH2HTransactionReq): any {
    const FUNCTION_URL = 'v1/transfers/H2H/amend';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        msgRqHdr,
      );
      return Promise.resolve(this.amendH2HTransactionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cancelH2HTransfer(req: any) {
    const FUNCTION_URL = 'v1/h2h/transaction/cancel';
    const requestData = this.H2HCancelTransferReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.H2HCancelTransferRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default TahweelAlrajhi;
