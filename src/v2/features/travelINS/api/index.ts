import type { CallAPITypes } from 'src/types';

import SharedMapping from 'src/api/index.mapping';
import type { APIResponseT } from 'src/api/index.types';
import type {
  CreateDraftPolicyReqType,
  CreateDraftPolicyResType,
  GeneratePolicyReqType,
  GeneratePolicyResType,
  GenerateQuotationReqType,
  GenerateQuotationResType,
  GetTripPlansResType,
  TravelINSInterface,
} from './types.ts';

class TravelINS extends SharedMapping implements TravelINSInterface {
  CallAPI: CallAPITypes;
  CONSTANTS: any;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants: any) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async createDraftPolicy(
    req: CreateDraftPolicyReqType
  ): APIResponseT<CreateDraftPolicyResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/travel-insurance/policy',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<CreateDraftPolicyResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTripPlans(policyId: string): APIResponseT<GetTripPlansResType> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: `v1/travel-insurance/policy/${policyId}/plans`,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {}
      );
      return Promise.resolve(
        this.apiResponseHandler<GetTripPlansResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async generateQuotation(
    policyId: string,
    req: GenerateQuotationReqType
  ): APIResponseT<GenerateQuotationResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: `v1/travel-insurance/policy/${policyId}/quote`,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<GenerateQuotationResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async generatePolicy(
    policyId: string,
    req: GeneratePolicyReqType
  ): APIResponseT<GeneratePolicyResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: `v1/travel-insurance/policy/${policyId}/generate`,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<GeneratePolicyResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default TravelINS;
