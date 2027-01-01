import {CallAPITypes} from 'urpay/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import type {APIResponseT} from 'src/api/index.types';
import SharedMapping from 'src/api/index.mapping';
import type {
  PEPCRMCreateReqType,
  PEPCRMCreateResType,
  PEPCRMQuestionnairesReqType,
  PEPCRMQuestionnairesResType,
} from './pepCrm.types';

class PepCrm extends SharedMapping {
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

  async getQuestionnaires(
    req: PEPCRMQuestionnairesReqType
  ): APIResponseT<PEPCRMQuestionnairesResType> {
    const FUNCTION_URL = 'v1/customer/pep-crm/questionnaires';
    const header = {
      xRequestId: req.requestId,
      lang: req.sessionLanguage,
    };

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        header,
        {pepType: req.pepType}
      );
      return Promise.resolve(
        this.apiResponseHandler<PEPCRMQuestionnairesResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async create(req: PEPCRMCreateReqType): APIResponseT<PEPCRMCreateResType> {
    const FUNCTION_URL = 'v1/customer/pep-crm/create';
    const {requestId, sessionLanguage, ...body} = req || {};
    const header = {
      xRequestId: requestId,
      lang: sessionLanguage,
    };

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        body,
        header
      );
      return Promise.resolve(
        this.apiResponseHandler<PEPCRMCreateResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default PepCrm;