// @flow

import type {APIHeaderType} from 'src/util/types';
import MusandMapping from './musand.mapping';
import type {MusanedDelegationWriteRqType} from './musand.types';

import {CallAPITypes} from 'src/types';

class Musand extends MusandMapping {
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getMusanedLaborersInformation(req: any): any {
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

  async getMusandPreviousSalary(req: GetMusanedPreviousSalaryReqType): any {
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

  async executeMusanedSalary(req: ExecuteMusanedSalaryReqType): any {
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

  async validateMusanedSalary(req: ValidateMusandSalaryReqType): any {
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

  async getDuePaymentList(req) {
    const FUNCTION_URL = 'v1/scheduled/bill/due-payment';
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

  // ---------------------------------------------------------------------------
  // Musaned salary delegation APIs (Swagger basePath: /v1/musaned/delegation)
  // Full URL: {WALLET_CORE_API}/v1/musaned/delegation/...
  // ---------------------------------------------------------------------------

  /**
   * POST v1/musaned/delegation/validate
   * Pre-checks delegation payload (delegated mobile, laborer POI details, month range, optional description).
   */
  async validateMusanedDelegationRequest(
    req: MusanedDelegationWriteRqType
  ): any {
    const FUNCTION_URL = 'v1/musaned/delegation/validate';
    const msgRqHdr: APIHeaderType = {};
    const requestData = this.musanedDelegationWriteReq(req);
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(
        this.validateMusanedDelegationRequestRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * POST v1/musaned/delegation/create
   * Creates a delegation request; 200 body includes delegationRequestId and status (e.g. ACTIVE, UNDERREVIEW).
   */
  async createMusanedDelegationRequest(req: MusanedDelegationWriteRqType): any {
    const FUNCTION_URL = 'v1/musaned/delegation/create';
    const msgRqHdr: APIHeaderType = {};
    const requestData = this.musanedDelegationWriteReq(req);
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.createMusanedDelegationRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * DELETE v1/musaned/delegation/delete
   * Removes a delegation request by id (JSON body per API contract).
   */
  async deleteMusanedDelegationRequest(req: any): any {
    const FUNCTION_URL = 'v1/musaned/delegation/delete';
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.MUSAND,
        },
        req,
        msgRqHdr
      );
      return Promise.resolve(this.musanedDelegationMutationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * PUT v1/musaned/delegation/update
   * Updates delegation request status (PENDING, APPROVED, REJECTED, COMPLETED, EXPIRED, REVOKED).
   */
  async updateMusanedDelegationRequestStatus(req: any): any {
    const FUNCTION_URL = 'v1/musaned/delegation/update';
    const msgRqHdr: APIHeaderType = {};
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
      return Promise.resolve(this.musanedDelegationMutationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * GET v1/musaned/delegation/delegationRequests
   * Query: delegatedConsumerId, limit, offset; optional status, createdConsumerId.
   */
  async getMusanedDelegatedRequestList(req: any): any {
    const FUNCTION_URL = 'v1/musaned/delegation/delegationRequests';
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
      return Promise.resolve(this.getMusanedDelegatedRequestListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * GET v1/musaned/delegation/delegationRequest/{delegationRequestId}
   * Single delegation request details.
   * Query: createdConsumerId?, delegatedConsumerId?, includeLaborers?, status?
   */
  async getMusanedDelegatedRequestDetails(req: any): any {
    const {delegationRequestId, ...query} = req;
    const FUNCTION_URL = `v1/musaned/delegation/delegationRequest/${delegationRequestId}`;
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
        query
      );
      return Promise.resolve(
        this.getMusanedDelegatedRequestDetailsRes(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   * GET v1/musaned/delegation/delegatedLaborers
   * Query: limit, offset; optional status. Pass **delegatedConsumerId** (To me) and/or **createdConsumerId** (From me).
   */
  async getMusanedDelegatedLaborerList(req: any): any {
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
