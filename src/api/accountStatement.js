// @flow

import type {APIHeaderType, APIResponseType} from '../util/types';

import AccountStatementMapping from './accountStatement.mapping';
import type {GenerateInvoicePDFReqType} from './accountStatement.types';

import {CallAPITypes} from 'urpay/types';

class AccountStatement extends AccountStatementMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: any;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: any
  ): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async generateAccountStatementFile(req: any): any {
    const FUNCTION_URL = 'v1/accounts/statements';

    const requestData = this.generateAccountStatementFileReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.ACCOUNTSTATEMENT,
        },

        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.generateAccountStatementFileRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async generateAccountStatementRequest(req: any): any {
    const FUNCTION_URL = 'v1/accounts/statement/request';

    const requestData = this.generateAccountStatementRequestReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.ACCOUNTSTATEMENT,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.generateAccountStatementRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async generateInvoicePDF(req: GenerateInvoicePDFReqType): any {
    const FUNCTION_URL = `v1/xvat/transcations/${req.transactionId}/invoice-details`;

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
        req
      );
      return Promise.resolve(this.generateInvoicePDFRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default AccountStatement;
