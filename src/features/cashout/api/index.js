// @flow
import SharedMapping from 'src/api/index.mapping';
import type {APIResponseT} from 'src/api/index.types';
import type {
  CashOutInterface,
  CreateQRCashOutReq,
  CreateQRCashOutRes,
  ExecuteQRCashOutReq,
  ExecuteQRCashOutRes,
  InitiateQRCashOutReq,
  InitiateQRCashOutRes,
  ValidateQRCashOutReq,
  ValidateQRCashOutRes,
} from 'src/features/cashout/api/types';
import type {CallAPITypes} from 'src/types';

class CashOut extends SharedMapping implements CashOutInterface {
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

  async validateQRCashOut(
    req: ValidateQRCashOutReq
  ): APIResponseT<ValidateQRCashOutRes> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/qr-cash-out/validate',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<ValidateQRCashOutRes>(response, {
          withHttpHeaders: true,
        })
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createQRCashOut(
    req: CreateQRCashOutReq
  ): APIResponseT<CreateQRCashOutRes> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/qr-cash-out/create',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<CreateQRCashOutRes>(response, {
          withHttpHeaders: true,
        })
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async initiateQRCashOut(
    req: InitiateQRCashOutReq
  ): APIResponseT<InitiateQRCashOutRes> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/qr-cash-out/initiate',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<InitiateQRCashOutRes>(response, {
          withHttpHeaders: true,
        })
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeQRCashOut(
    req: ExecuteQRCashOutReq
  ): APIResponseT<ExecuteQRCashOutRes> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/qr-cash-out/execute',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<ExecuteQRCashOutRes>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default CashOut;
