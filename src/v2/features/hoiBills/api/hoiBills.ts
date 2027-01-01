import type {CallAPITypes} from 'src/types';
import SharedMapping from 'src/api/index.mapping';

import type {
  HoiBillsInterface,
  HoiUtilityAccountInquiryReqType,
  HoiUtilityAccountInquiryResType,
  HoiUtilityCountriesInquiryReqType,
  HoiUtilityCountriesInquiryResType,
  HoiUtilityOperatorsInquiryReqType,
  HoiUtilityOperatorsInquiryResType,
  HoiUtilityProductsInquiryReqType,
  HoiUtilityProductsInquiryResType,
  HoiUtilityTransactionExecuteReqType,
  HoiUtilityTransactionExecuteResType,
} from './types';
import {APIResponseT} from 'src/api/index.types';

class HOIBills extends SharedMapping implements HoiBillsInterface {
  CallAPI: CallAPITypes;
  CONSTANTS: any;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants: any) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getHoiUtilityCountries(
    req: HoiUtilityCountriesInquiryReqType
  ): APIResponseT<HoiUtilityCountriesInquiryResType> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/payments/hoi/utility/countries',
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        {},
        {},
        req
      );

      return Promise.resolve(
        this.apiResponseHandler<HoiUtilityCountriesInquiryResType>(response!)
      );
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async getHoiUtilityOperators(
    req: HoiUtilityOperatorsInquiryReqType
  ): APIResponseT<HoiUtilityOperatorsInquiryResType> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/payments/hoi/utility/operators',
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        {},
        {},
        req
      );

      return Promise.resolve(
        this.apiResponseHandler<HoiUtilityOperatorsInquiryResType>(response!)
      );
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async getHoiUtilityProducts(
    req: HoiUtilityProductsInquiryReqType
  ): APIResponseT<HoiUtilityProductsInquiryResType> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v1/payments/hoi/utility/products',
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        {},
        {},
        req
      );

      return Promise.resolve(
        this.apiResponseHandler<HoiUtilityProductsInquiryResType>(response!)
      );
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async hoiUtilityAccountInquiry(
    req: HoiUtilityAccountInquiryReqType
  ): APIResponseT<HoiUtilityAccountInquiryResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/hoi/utility/account',
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        req
      );

      return Promise.resolve(
        this.apiResponseHandler<HoiUtilityAccountInquiryResType>(response!)
      );
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async hoiUtilityTransactionExecute(
    req: HoiUtilityTransactionExecuteReqType
  ): APIResponseT<HoiUtilityTransactionExecuteResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/hoi/utility/transaction/execute',
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        req
      );

      return Promise.resolve(
        this.apiResponseHandler<HoiUtilityTransactionExecuteResType>(response!)
      );
    } catch (error) {
      return Promise.reject(error);
    }
  }
}

export default HOIBills;
