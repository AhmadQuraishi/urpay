// @flow

import type {APIHeaderType, APIResponseType} from '../util/types';
import {
  GetSelaQRListReqType,
  GetSelaQRListResType,
  UpdateSelaQRReqType,
  UpdateSelaQRResType,
  ExecuteWalletToSelaTransferReqType,
  ExecuteWalletToSelaTransferResType,
  ValidateWalletToSelaTransferReqType,
  ValidateWalletToSelaTransferResType,
  DeleteSelaQRReqType,
  DeleteSelaQRResType,
  GetSelaQRDetailsReqType,
  GetSelaQRDetailsResType,
} from './sela.types';
import SelaMapping from './sela.mapping';

import {CallAPITypes} from 'urpay/types';

class Sela extends SelaMapping {
  CallAPI: CallAPITypes;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getSelaQRList(req: any): any {
    const FUNCTION_URL = 'v1/sela/qrs';

    const requestData = this.getSelaQRListReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SELA,
        },

        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getSelaQRListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateSelaQR(req: any): any {
    const FUNCTION_URL = 'v1/sela/qr';

    const requestData = this.updateSelaQRReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SELA,
        },

        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.updateSelaQRRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addSelaQR(req: any): any {
    const FUNCTION_URL = 'v1/sela/qr';

    const requestData = this.addSelaQRReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SELA,
        },

        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.addSelaQRRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateWalletToSelaTransfer(
    req: any
  ): {body: ValidateWalletToSelaTransferReqType} & APIResponseType {
    const FUNCTION_URL = 'v1/payments/sela/validate';

    const requestData = this.validateWalletToSelaTransferReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SELA,
        },

        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.validateWalletToSelaTransferRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeWalletToSelaTransfer(
    req: any
  ): {body: ExecuteWalletToSelaTransferReqType} & APIResponseType {
    const FUNCTION_URL = 'v1/payments/sela/execute';

    const requestData = this.executeWalletToSelaTransferReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SELA,
        },

        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.executeWalletToSelaTransferRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deleteSelaQR(req: any): {body: DeleteSelaQRReqType} & APIResponseType {
    const FUNCTION_URL = 'v1/sela/qr';

    const requestData = this.deleteSelaQRReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SELA,
        },

        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.deleteSelaQRRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getSelaQRDetails(req: GetSelaQRDetailsReqType): any {
    const FUNCTION_URL = `v1/sela/qr/details/${req.qr_guid}`;

    const requestData = this.getSelaQRDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SELA,
        },

        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getSelaQRDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Sela;
