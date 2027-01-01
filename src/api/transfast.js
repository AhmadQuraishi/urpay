import type {APIConstantsInterface} from './_constants.types';
import type {APIHeaderType} from '../util/types';
import TransFastMapping from './transfast.mapping';
import type {
  AmendTransFastTransactionReqType,
  CancelTransFastTransferReqType,
  ExecuteTransFastTransferReqType,
  TransFastBanksReqType,
  TransFastBranchesReqType,
  TransFastCitiesReqType,
  TransFastRequiredFieldsReqType,
  TransFastResolveTransferReqType,
  ValidateTransFastTransferReqType,
} from './transfast.types';
import {
  GetTransFastPriceEstimateReqType,
  TransFastPayerIdReqType,
  TransFastTransactionDetailsReqType,
} from './transfast.types';
import {Util} from 'urpay/utils';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import { buildRemittanceEventData, REMITTANCE_DATA } from '../firebase/firebaseAnalytics/analyticApis';

class TransFast extends TransFastMapping {
  CallAPI: any;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: any, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getTransFastPayerIds(req: TransFastPayerIdReqType): any {
    const FUNCTION_URL = `v1/Transfast/payers`;
    const requestData = this.transFastPayerIdReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.transFastPayerIdRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTransFastRequiredFields(req: TransFastRequiredFieldsReqType): any {
    const FUNCTION_URL = `v1/transfast/required-fields`;
    const requestData = this.transFastRequiredFieldsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        requestData,
       {},
       {},
       {},
       {TTL: 60 * 24, enabled: true}
      );
      return Promise.resolve(this.transFastRequiredFieldsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTransFastBanks(req: TransFastBanksReqType): any {
    const FUNCTION_URL = `v1/Transfast/banks`;
    const requestData = this.transFastBanksReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.transFastBanksRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTransFastCities(req: TransFastCitiesReqType): any {
    const FUNCTION_URL = `v1/Transfast/cities`;
    const requestData = this.transFastCitiesReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.transFastCitiesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTransFastBranchesFromIFSC(req: any): any {
    const FUNCTION_URL = `v1/Transfast/transaction/BankDetailByRoutingNo`;
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        req,
      );
      return Promise.resolve(this.transFastBranchesIFSCRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTransFastBranches(req: TransFastBranchesReqType): any {
    const FUNCTION_URL = `v1/Transfast/BankBranch`;
    const requestData = this.transFastBranchesReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.transFastBranchesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTransFastPriceEstimate(req: GetTransFastPriceEstimateReqType): any {
    const FUNCTION_URL = `v1/transfast/price-estimator`;
    const requestData = this.getTransFastPriceEstimateReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getTransFastPriceEstimateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateTransFastTransfer(req: ValidateTransFastTransferReqType): any {
    const FUNCTION_URL = `v1/transfers/transfast/validate`;
    const requestData = this.validateTransFastTransferReq(req);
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
      );
      return Promise.resolve(this.validateTransFastTransferRes(response,req));
    } catch (e) {
         analyticsService.logEvent(
        REMITTANCE_DATA.REMITTANCE_VALIDATION_FAILED,
        buildRemittanceEventData(req)
      );
      return Promise.reject(e);
    }
  }

  async executeTransFastTransfer(req: ExecuteTransFastTransferReqType): any {
    const FUNCTION_URL = `v1/transfers/transfast/execute`;
    const requestData = this.executeTransFastTransferReq(req);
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
      );
      return Promise.resolve(this.executeTransFastTransferRes(response,req));
    } catch (e) {
         analyticsService.logEvent(
        REMITTANCE_DATA.REMITTANCE_EXECUTE_FAILED,
        buildRemittanceEventData(req)
      );
      return Promise.reject(e);
    }
  }

  async getTransFastTransactionDetails(
    req: TransFastTransactionDetailsReqType,
  ): any {
    const FUNCTION_URL = `v1/transfast/wallets/${req.walletNumber}/transfast/transactions/${req.transactionReferenceNumber}`;
    const requestData = this.transFastTransactionDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TRANSFERS,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.transFastTransactionDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cancelTransFastTransfer(req: CancelTransFastTransferReqType): any {
    const FUNCTION_URL = `v1/transfers/transfast/cancel`;
    const requestData = this.cancelTransFastTransferReq(req);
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
      );
      return Promise.resolve(this.cancelTransFastTransferRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async resolveTransfast(req: TransFastResolveTransferReqType): any {
    const FUNCTION_URL = 'v1/consumers/mto/additional-info';

    const requestData = this.resolveTransfastReq(req);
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
      return Promise.resolve(this.resolveTransfastRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMTOAdditionalInfo(referenceId: string, mtoType, beneficiaryId): any {
    let FUNCTION_URL = `v1/consumers/mto/additional-info?mtoType=${mtoType}&referenceId=${referenceId}`;
    if (mtoType === Util.Constants.TRANSFER_OPTIONS.WU){
      FUNCTION_URL += `&beneficiaryId=${beneficiaryId}`;
    }
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI('get', {url: FUNCTION_URL, type: this.CONSTANTS.API_URL_TYPES.WALLET}, {}, msgRqHdr);
      return Promise.resolve(this.getTransfastAdditionalInfoRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async amendTransFastTransaction(req: AmendTransFastTransactionReqType): any {
    const FUNCTION_URL = `v1/transfers/transfast/amend`;
    const requestData = this.amendTransFastTransactionReq(req);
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
        undefined,
        undefined,
      );
      return Promise.resolve(this.amendTransFastTransactionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default TransFast;
