import type {APIConstantsInterface} from './_constants.types';
import ManageMTOMapping from './manage-mto.mapping';
import {CurrenciesOptionsRequest, DeliveryOptionsRequest} from './manage-mto.types';

class ManageMTO extends ManageMTOMapping {
  CallAPI: any;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: any, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getCurrencies(req: CurrenciesOptionsRequest): any {
    const FUNCTION_URL = 'v1/manage-mto/currencies';
    const request = this.getCurrenciesReq(req);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        request,
       {},
       {},
       {},
       {TTL: 60 * 24, enabled: true}
      );
      return Promise.resolve(this.getCurrenciesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDeliveryOptions(req: DeliveryOptionsRequest): any {
    const FUNCTION_URL = 'v1/manage-mto/delivery-options';
    const request = this.getDeliveryOptionsReq(req);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        request,
       {},
       {},
       {},
       {TTL: 60 * 24, enabled: true}
      );
      return Promise.resolve(this.getDeliveryOptionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getAvailableMTOs(countryCode: string): any {
    const FUNCTION_URL = 'v1/unified/mtos/' + countryCode;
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
      );
      return Promise.resolve(this.getMTOsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getBanksList(req: any): any {
    const FUNCTION_URL = 'v1/international-transfers/banks';
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        req,
      );
      return Promise.resolve(this.getBankListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCountryList(): any {
    const FUNCTION_URL = 'v1/manage-mto/countries';
    const requestData1 = this.getCountryListReq(null, 0);
    const requestData2 = this.getCountryListReq(null, 150);
    try {
      const response1 = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        requestData1,
        undefined,
        false,
        undefined,
        {
          enabled: true,
          TTL: 24 * 60,
        },
      );
      const response2 = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        requestData2,
        undefined,
        false,
        undefined,
        {
          enabled: true,
          TTL: 24 * 60,
        },
      );
      return Promise.resolve(this.getCountryListRes(response1, response2));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default ManageMTO;
