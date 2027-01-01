// @flow

import type {APIHeaderType} from 'src/util/types';
import MusandMapping from './mapping';

import {CallAPITypes} from 'src/types';
import {
  ExecuteMusanedSalaryReqType,
  GetMusanedPreviousSalaryReqType,
  ValidateMusandSalaryReqType,
  GetMusanedDelegatedLaborerListReqType,
} from './types';

class Musand extends MusandMapping {
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getMusanedLaborersInformation(req: any): Promise<any> {
    const FUNCTION_URL = 'v1/laborers/information';
    const requestData = this.getMusanedLaborersInformationReq(req);
    const msgRqHdr: APIHeaderType = {lang: req.lang};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getMusanedLaborersInformationRes(response));
      // return Promise.resolve(this.getMusanedLaborersInformationRes({}));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMusandPreviousSalary(req: GetMusanedPreviousSalaryReqType): Promise<any> {
    const FUNCTION_URL = `v1/transfers/musaned/${req.consumerId}/get-previous-salary`;

    const msgRqHdr: APIHeaderType = {lang: req.lang};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        {},
        msgRqHdr,
        req
      );

      return Promise.resolve(this.getMusanedPreviousSalaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeMusanedSalary(req: ExecuteMusanedSalaryReqType): Promise<any> {
    const FUNCTION_URL = 'v1/transfers/musaned/salary-payment/execute';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        req,
        msgRqHdr
      );
      return Promise.resolve(this.executeMusanedSalaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateMusanedSalary(req: ValidateMusandSalaryReqType): Promise<any> {
    const FUNCTION_URL = 'v1/transfers/musaned/salary-payment/validate';
    const msgRqHdr: APIHeaderType = {};

    let data = {}; //<- Data to send with Axios

    Object.keys(req).map((key) => {
      if (req[key]) {
        data[key] = req[key];
      }
    });

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        data,
        msgRqHdr
      );
      return Promise.resolve(this.validateMusanedSalaryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMusanedTransactionDetails(req: string) {
    const FUNCTION_URL = 'v1/musaned/musanedNotificationsDetails/' + req;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        {},
        {}
      );
      return Promise.resolve(this.getMusanedTransactionDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMusanedTransactionPDF(req: string) {
    const FUNCTION_URL = 'v1/musaned/createmusanedtransactiondetails';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        {
          transactionRequestId: req,
        },
        {}
      );
      return Promise.resolve(this.getMusanedTransactionPDFRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateMusanedBulkSalary(req) {
    const FUNCTION_URL = 'v1/transfers/musaned/bulk-salary-payment/validate';
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        req,
        msgRqHdr
      );
      return Promise.resolve(this.getGenericResponse(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeMusanedBulkSalary(req) {
    const FUNCTION_URL = 'v1/transfers/musaned/bulk-salary-payment/execute';
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        req,
        msgRqHdr
      );
      return Promise.resolve(this.getGenericResponse(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateSchedulePayments(req) {
    const FUNCTION_URL = 'v1/musaned/scheduled/salary/payment-update';
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        req,
        msgRqHdr
      );
      return Promise.resolve(this.getGenericResponse(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addSchedulePayment(req) {
    const FUNCTION_URL = 'v1/musaned/scheduled-payment/add';
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        req,
        msgRqHdr
      );
      return Promise.resolve(this.getGenericResponse(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateSchedulePayment(req) {
    const FUNCTION_URL = 'v1/musaned/scheduled/salary/payment-validation';
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        req,
        msgRqHdr
      );

      return Promise.resolve(this.getScheduleValidateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCompletedPaymentsList() {
    const FUNCTION_URL = 'v1/scheduling/musaned/completed-payments';
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        undefined,
        msgRqHdr,
        {limit: 100, offset: 0}
      );
      return Promise.resolve(this.getGenericResponse(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPaymentsList(req) {
    const FUNCTION_URL = 'v1/sadad/scheduled/bill/settings-view';
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        undefined,
        msgRqHdr,
        req
      );
      return Promise.resolve(this.getGenericResponse(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async pauseResumePayment(req) {
    const FUNCTION_URL = 'v1/sadad/scheduled-payment/status';
    const msgRqHdr = {};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        req,
        msgRqHdr
      );
      return Promise.resolve(this.getGenericResponse(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getMusanedDelegatedLaborerList(req: GetMusanedDelegatedLaborerListReqType): Promise<any> {
    const FUNCTION_URL = 'v1/musaned/delegation/delegatedLaborers';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        undefined,
        msgRqHdr,
        req
      );
      return Promise.resolve(this.getMusanedDelegatedLaborerListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Musand;