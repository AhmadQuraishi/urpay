import type {CallAPITypes} from 'urpay/types';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import SharedMapping from 'src/api/index.mapping';
import type {APIResponseT as APIRespT} from 'src/api/index.types';

import type {
  GiftsendaGetCountriesResType,
  GiftsendaGetCategoriesReqType,
  GiftsendaGetCategoriesResType,
  GiftsendaGetProductReqType,
  GiftsendaGetProductResType,
  GiftsendaGetProductDetailsReqType,
  GiftsendaGetProductDetailsResType,
  GiftsendaCreateOrderReqType,
  GiftsendaCreateOrderResType,
  GiftsendaOrderPaymentReqType,
  GiftsendaGetOrdersReqType,
  GiftsendaGetOrdersResType,
} from './types';

export default class GlobalGifts extends SharedMapping {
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

  async getCountries(): APIRespT<GiftsendaGetCountriesResType> {
    const FUNCTION_URL = 'v1/international-marketplace/giftsenda/countries';
    const msgRqHdr = {} as any;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GLOBAL_GIFTS,
        },
        {},
        msgRqHdr,
        {}
      );
      return Promise.resolve(
        this.apiResponseHandler<GiftsendaGetCountriesResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCategories(
    req: GiftsendaGetCategoriesReqType = {}
  ): APIRespT<GiftsendaGetCategoriesResType> {
    const FUNCTION_URL = 'v1/international-marketplace/giftsenda/categories';
    const msgRqHdr = {} as any;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GLOBAL_GIFTS,
        },
        {},
        msgRqHdr,
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<GiftsendaGetCategoriesResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getProducts(
    req: GiftsendaGetProductReqType
  ): APIRespT<GiftsendaGetProductResType> {
    const FUNCTION_URL = 'v1/international-marketplace/giftsenda/get-product';
    const msgRqHdr = {} as any;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GLOBAL_GIFTS,
        },
        {},
        msgRqHdr,
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<GiftsendaGetProductResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getProductDetails(
    req: GiftsendaGetProductDetailsReqType
  ): APIRespT<GiftsendaGetProductDetailsResType> {
    const FUNCTION_URL = `v1/international-marketplace/giftsenda/product-details/${req.id}`;
    const msgRqHdr = {} as any;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GLOBAL_GIFTS,
        },
        {},
        msgRqHdr,
        {}
      );
      return Promise.resolve(
        this.apiResponseHandler<GiftsendaGetProductDetailsResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createOrder(
    req: GiftsendaCreateOrderReqType
  ): APIRespT<GiftsendaCreateOrderResType> {
    const FUNCTION_URL = 'v1/international-marketplace/giftsenda/createOrder';
    const msgRqHdr = {} as any;
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GLOBAL_GIFTS,
        },
        req,
        msgRqHdr,
        {}
      );
      return Promise.resolve(
        this.apiResponseHandler<GiftsendaCreateOrderResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getOrders(
    req: GiftsendaGetOrdersReqType
  ): APIRespT<GiftsendaGetOrdersResType> {
    const FUNCTION_URL = 'v1/international-marketplace/giftsenda/order';
    const msgRqHdr = {} as any;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GLOBAL_GIFTS,
        },
        {},
        msgRqHdr,
        req,
        {},
        { invalidateCache: true } 
      );
      return Promise.resolve(
        this.apiResponseHandler<GiftsendaGetOrdersResType>(response!)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  // The OTP and device headers are attached by the shared API client.
  async payOrder(req: GiftsendaOrderPaymentReqType): APIRespT<object> {
    const FUNCTION_URL = 'v1/international-marketplace/giftsenda/order/payment';
    const msgRqHdr = {} as any;
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.GLOBAL_GIFTS,
        },
        req,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.apiResponseHandler<object>(response!));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}
