import type {CallAPITypes} from 'urpay/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import SharedMapping from 'src/api/index.mapping';
import type {APIResponseT as APIRespT} from 'src/api/index.types';
import type {APIResponseType} from 'src/util/types';

import {
  AdvanceSalaryStartProcessReqType,
  AdvanceSalaryGetApplicationReqType,
  AdvanceSalaryGetApplicationResType,
  AdvanceSalaryCancelApplicationReqType,
  AdvanceSalaryOfferDetailsReqType,
  AdvanceSalaryOfferDetailsResType,
  AdvanceSalaryIVRStatusReqType,
  AdvanceSalaryIVRStatusResType,
  AdvanceSalaryContractsInquiryReqType,
  AdvanceSalaryContractsInquiryResType,
  AdvanceSalarySignContractsReqType,
  AdvanceSalaryRejectIVRReqType,
  AdvanceSalaryEligibilityCheckResType,
  AcceptRejectContractReqType,
  AdvanceSalaryStartProcessResType,
} from './types';

export default class AdvanceSalary extends SharedMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface
  ) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async AdvanceSalaryEligibilityCheck(): APIRespT<AdvanceSalaryEligibilityCheckResType> {
    const FUNCTION_URL = 'v1/emkan/advance-salary/eligibility/check';
    const requestData = {};
    const msgRqHdr = {} as any;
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
      return Promise.resolve(
        this.apiResponseHandler<AdvanceSalaryEligibilityCheckResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AdvanceSalaryStartProcess(
    req: AdvanceSalaryStartProcessReqType
  ): APIRespT<AdvanceSalaryStartProcessResType> {
    const FUNCTION_URL = 'v1/emkan/advance-salary/start/process';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<AdvanceSalaryStartProcessResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AdvanceSalaryGetApplications(
    req: AdvanceSalaryGetApplicationReqType,
    invalidateCache: boolean
  ): APIRespT<AdvanceSalaryGetApplicationResType> {
    const FUNCTION_URL = 'v1/emkan/advance-salary/applications/inquiry';
    const requestData = req;
    const msgRqHdr = {} as any;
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
        invalidateCache
      );
      return Promise.resolve(
        this.apiResponseHandler<AdvanceSalaryGetApplicationResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AdvanceSalaryCancelApplication(
    req: AdvanceSalaryCancelApplicationReqType
  ): APIRespT<APIResponseType> {
    const FUNCTION_URL = `v1/emkan/advance-salary/application/${req.applicationId}/cancel`;

    const requestData = req.input;
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        requestData
      );
      return Promise.resolve(
        this.apiResponseHandler<APIResponseType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AdvanceSalaryOfferDetails(
    req: AdvanceSalaryOfferDetailsReqType
  ): APIRespT<AdvanceSalaryOfferDetailsResType> {
    const FUNCTION_URL = `v1/emkan/advance-salary/applications/${req.applicationId}/offer/inquiry`;
    const requestData = {};
    const msgRqHdr = {} as any;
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
      return Promise.resolve(
        this.apiResponseHandler<AdvanceSalaryOfferDetailsResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AdvanceSalaryIVRStatus(
    req: AdvanceSalaryIVRStatusReqType
  ): APIRespT<AdvanceSalaryIVRStatusResType> {
    const FUNCTION_URL = `v1/emkan/advance-salary/applications/${req.applicationId}/ivr/status/inquiry`;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        {},
        {},
        true
      );
      return Promise.resolve(
        this.apiResponseHandler<AdvanceSalaryIVRStatusResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AdvanceSalaryContractsInquiry(
    req: AdvanceSalaryContractsInquiryReqType
  ): APIRespT<AdvanceSalaryContractsInquiryResType> {
    const FUNCTION_URL = `v1/emkan/advance-salary/applications/${req.applicationId}/contracts/inquiry`;
    const requestData = {};
    const msgRqHdr = {} as any;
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
      return Promise.resolve(
        this.apiResponseHandler<AdvanceSalaryContractsInquiryResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AdvanceSalarySignContracts(
    req: AdvanceSalarySignContractsReqType
  ): APIRespT<AdvanceSalaryIVRStatusReqType> {
    const FUNCTION_URL = `v1/emkan/advance-salary/application/${req.applicationId}/contracts/sign`;
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<AdvanceSalaryIVRStatusReqType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AcceptDeclineContract(
    req: AcceptRejectContractReqType
  ): APIRespT<APIResponseType> {
    const FUNCTION_URL = 'v1/emkan/advance-salary/accept-decline/application';
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<APIResponseType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async AdvanceSalaryRejectIVR(
    req: AdvanceSalaryRejectIVRReqType
  ): APIRespT<APIResponseType> {
    const FUNCTION_URL = `v1/emkan/advance-salary/applications/${req.applicationId}/reject`;

    const requestData = req.input;
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        requestData
      );
      return Promise.resolve(
        this.apiResponseHandler<APIResponseType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
}
