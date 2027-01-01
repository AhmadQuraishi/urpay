// @flow
import type {CallAPITypes} from 'src/types';

import type {
  TakafulInterface,
  TakafulPlansReqType,
  TakafulPlansResType,
  ValidateVehiclesReqType,
  ValidateVehiclesResType,
  InsuranceQuotationReqType,
  InsuranceQuotationResType,
  takafulAddDriverReqType,
  takafulAddDriverResType,
  takafulDeletDriverReqType,
  takafulCarImageUploadReqType,
  takafulPolicyDraftReqType,
  takafulPolicyDraftResType,
  takafulPolicyCancelReqType,
  takafulPolicyExecuteReqType,
  takafulPolicyExecuteResType
} from './takaful.types';
import SharedMapping from 'src/api/index.mapping';
import type {APIResponseT} from 'src/api/index.types';
import type {ValidateUserReqType, ValidateUserResType} from './takaful.types';

class Takaful extends SharedMapping implements TakafulInterface {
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

  async getTakafulPlans(
    req: TakafulPlansReqType
  ): APIResponseT<TakafulPlansResType> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/takaful/motor/insurance/plans',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<TakafulPlansResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateTakafulUser(
    req: ValidateUserReqType
  ): APIResponseT<ValidateUserResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v2/takaful/insured/validate',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<ValidateUserResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async validateTakafulVehicle(
    req: ValidateVehiclesReqType
  ): APIResponseT<ValidateVehiclesResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v2/takaful/vehicles/validate',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<ValidateVehiclesResType>(response)
      );
    } catch (e) {

      return Promise.reject(e);
    }
  }
  async getInsuranceQuotation(
    req: InsuranceQuotationReqType
  ): APIResponseT<InsuranceQuotationResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v2/takaful/quotation/inquiry',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<ValidateVehiclesResType>(response)
      );
    } catch (e) {

      return Promise.reject(e);
    }
  }
  async addDriver(
    req: takafulAddDriverReqType
  ): APIResponseT<takafulAddDriverResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v2/takaful/drivers/add',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<takafulAddDriverResType>(response)
      );
    } catch (e) {

      return Promise.reject(e);
    }
  }
  async deleteDriver(req: takafulDeletDriverReqType): APIResponseT {
    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: 'v2/takaful/driver',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {

      return Promise.reject(e);
    }
  };
  async uploadImage(req: takafulCarImageUploadReqType): APIResponseT {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v2/takaful/vehicle/upload-image',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  };
  async takafulPolicyDraft(
    req: takafulPolicyDraftReqType
  ): APIResponseT<takafulPolicyDraftResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v2/takaful/policy/draft',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<takafulAddDriverResType>(response)
      );
    } catch (e) {

      return Promise.reject(e);
    }
  };
  async cancelPolicyPurchase (req: takafulPolicyCancelReqType): APIResponseT {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v2/takaful/policy/cancel',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  };
  async takafulPolicyExecute(
    req: takafulPolicyExecuteReqType
  ): APIResponseT<takafulPolicyExecuteResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v2/takaful/policy/execute',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<takafulPolicyExecuteResType>(response)
      );
    } catch (e) {

      return Promise.reject(e);
    }
  };
}

export default Takaful;
