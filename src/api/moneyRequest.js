// @flow
import MoneyRequestMapping from './moneyRequest.Mapping';
import type {ValidateCardTopUpReqType} from './payments.types';
import type {APIHeaderType} from '../util/types';
import type {
  MoneyGiftFundTransferReqType,
  MoneyRequestUpdateReqType,
  MoneyRequestListInquiryReqType,
  MoneyRequestDetailsInquiryReqType,
  MoneyRequestValidateReqType,
  MoneyRequestCreateReqType,
  moneyRequestQRCreateReqType,
  validateAccountForMoneyRequestThroughQRReqType,
  executeMoneyRequestByQRReqType,
  getMoneyRequestDetailsFromQRReqType,
} from './moneyRequest.types';
import uuid from 'react-native-uuid';

import {CallAPITypes} from 'urpay/types';

class MoneyRequest extends MoneyRequestMapping {
  CallAPI: CallAPITypes;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async moneyRequestUpdate(req: MoneyRequestUpdateReqType): any {
    const FUNCTION_URL = `v3/transfers/money-requests/${req.moneyRequestId}`;

    const requestData = this.moneyRequestUpdateReq(req);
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
      return Promise.resolve(this.moneyRequestUpdateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async moneyRequestListInquiry(req: MoneyRequestListInquiryReqType): any {
    const FUNCTION_URL = 'v1/transfers/money-requests';

    const requestData = this.moneyRequestListInquiryReq(req);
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
        requestData
      );
      return Promise.resolve(this.moneyRequestListInquiryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async moneyRequestDetailsInquiry(
    req: MoneyRequestDetailsInquiryReqType
  ): any {
    const FUNCTION_URL = `v1/transfers/money-requests/${req.moneyRequestId}`;

    const requestData = this.moneyRequestDetailsInquiryReq(req);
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
        requestData
      );
      return Promise.resolve(this.moneyRequestDetailsInquiryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async moneyRequestValidate(req: MoneyRequestValidateReqType): any {
    const FUNCTION_URL = 'v1/transfers/money-requests/validate';

    const requestData = this.moneyRequestValidateReq(req);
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
      return Promise.resolve(this.moneyRequestValidateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async moneyRequestCreate(req: MoneyRequestCreateReqType): any {
    const FUNCTION_URL = 'v1/transfers/money-requests';

    const requestData = this.moneyRequestCreateReq(req);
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
      return Promise.resolve(this.moneyRequestCreateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async moneyRequestBulkCreate(req: MoneyRequestCreateReqType): any {
    const FUNCTION_URL = 'v1/transfers/money-requests/bulk';

    const msgRqHdr: APIHeaderType = {};

    if (!req.parentTransactionReferenceId) {
      const requestId = uuid.v1();
      msgRqHdr.xRequestId = requestId;
      req = {...req, parentTransactionReferenceId: requestId};
    }

    const requestData = this.moneyRequestBulkReq(req);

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
      return Promise.resolve(this.moneyRequestBulkRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // Money request summary

  async moneyRequestSummary(req: {}): any {
    const FUNCTION_URL = `v1/consumers/money-requests/summary`;

    const requestData = this.moneyRequestListSummaryReq(req);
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
        requestData
      );
      return Promise.resolve(this.moneyRequestListSummaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async moneyRequestByQR(req: moneyRequestQRCreateReqType): any {
    const FUNCTION_URL = 'v1/money-request/qr/create';

    const requestData = this.moneyRequestQRCreateReq(req);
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
      return Promise.resolve(this.moneyRequestQRCreateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMoneyRequestDetailsFromQR(
    req: getMoneyRequestDetailsFromQRReqType
  ): any {
    const FUNCTION_URL = 'v1/money-request/qr/details';

    const requestData = this.getMoneyRequestDetailsFromQRReq(req);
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
      return Promise.resolve(this.getMoneyRequestDetailsFromQRRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateAccountForMoneyRequestThroughQR(
    req: validateAccountForMoneyRequestThroughQRReqType
  ): any {
    const FUNCTION_URL = 'v1/money-request/qr/wallet-to-wallet/validate';

    const requestData = this.validateAccountForMoneyRequestThroughQRReq(req);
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
      return Promise.resolve(
        this.validateAccountForMoneyRequestThroughQRRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeMoneyRequestByQR(req: executeMoneyRequestByQRReqType): any {
    const FUNCTION_URL = 'v1/money-request/qr/wallet-to-wallet/execute';

    const requestData = this.executeMoneyRequestByQRReq(req);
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
      return Promise.resolve(this.executeMoneyRequestByQRRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default MoneyRequest;
