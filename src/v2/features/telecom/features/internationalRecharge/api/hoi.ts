import {CallAPITypes} from 'src/types';

import type {APIResponseT} from 'src/api/index.types';

import HoiMapping from './hoi.mapping';
import type {APIHeaderType} from 'urpay/utils/types';
import type {
  ExecuteEsimAddOnsReqType,
  ExecuteEsimReqType,
  GetEsimAddOnsPackagesListReqType,
  GetEsimCountryListReqType,
  GetEsimCountryListResType,
  GetEsimNetworksListReqType,
  GetEsimNetworksListResType,
  GetEsimPackagesListReqType,
  GetEsimPackagesListResType,
  GetEsimRegionsLisListReqType,
  GetEsimRegionsLisListResType,
  GetHoiCountryListReqType,
  GetOrderedeSIMReqType,
  GetOrderedeSIMResType,
  GetPackagesConsumptionResType,
  GetProductDescriptionReqType,
  GetProductsByNumberReqType,
  HoiProvidersReqType,
  ValidateEsimAddOnsReqType,
  ValidateEsimReqType,
  WalletToHoiTransferExecuteReqType,
  WalletToHoiTransferValidateReqType,
  GetProductDescriptionResType,
} from './hoi.types';

class Hoi extends HoiMapping {
  CallAPI: CallAPITypes;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getHoiCountryList(req: GetHoiCountryListReqType): any {
    const FUNCTION_URL = 'v2/payments/hoi/country-list';

    const requestData = this.getHoiCountryListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        {},
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.getHoiCountryListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async hoiProviders(req: HoiProvidersReqType): any {
    const FUNCTION_URL = `v2/payments/hoi/country/${req.countryCode}/providers`;

    const requestData = this.hoiProvidersReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        {},
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.hoiProvidersRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletToHoiTransferExecute(
    req: WalletToHoiTransferExecuteReqType,
  ): any {
    const FUNCTION_URL = 'v2/payments/wallet-to-hoi/execute';

    const requestData = this.walletToHoiTransferExecuteReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.walletToHoiTransferExecuteRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getProviderProducts(req: GetProviderProductsReqType): any {
    const FUNCTION_URL = `v2/payments/hoi/country/providers/${req.providerCode}/products`;
    const requestData = this.getProviderProductsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.getProviderProductsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async walletToHoiTransferValidate(
    req: WalletToHoiTransferValidateReqType,
  ): any {
    const FUNCTION_URL = 'v1/payments/wallet-to-hoi/validate';

    const requestData = this.walletToHoiTransferValidatesReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.walletToHoiTransferValidateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getProductsByNumber(req: GetProductsByNumberReqType): any {
    const FUNCTION_URL = `v1/payments/hoi/products/number/${req.phoneNumber}`;

    const requestData = this.getProductsByNumberReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        {},
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.getProductsByNumberRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getProductDescription(req: GetProductDescriptionReqType): any {
    const FUNCTION_URL = `v1/payments/hoi/products/${req.productCode}/description`;

    const requestData = this.getProductsByNumberReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        {},
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.getProductDescriptionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getEsimCountryList(
    req: GetEsimCountryListReqType,
  ): APIResponseT<GetEsimCountryListResType> {
    const FUNCTION_URL = 'v1/payments/hoi/eSIM/country-lists';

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
      return Promise.resolve(this.esimCountryListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getEsimRegionsList(
    req: GetEsimRegionsLisListReqType,
  ): APIResponseT<GetEsimRegionsLisListResType> {
    const FUNCTION_URL = 'v1/payments/hoi/eSIM/region-lists';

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
      return Promise.resolve(this.esimRegionListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getEsimPackgesList(
    params: GetEsimPackagesListReqType,
  ): APIResponseT<GetEsimPackagesListResType> {
    const FUNCTION_URL = 'v1/payments/hoi/eSIM/package-lists';

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        params,
      );
      return Promise.resolve(this.esimPackagesListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getEsimNetworksList(
    req: GetEsimNetworksListReqType,
  ): APIResponseT<GetEsimNetworksListResType> {
    const FUNCTION_URL = 'v1/payments/hoi/eSIM/network-lists';

    const params = this.esimNetworksListReq(req);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        params,
      );
      return Promise.resolve(this.esimNetworksListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateEsim(
    req: ValidateEsimReqType,
  ): any {
    const FUNCTION_URL = 'v1/payments/esim/subscription/validate';

    const requestData = this.validateEsimReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.validateEsimRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeEsim(
    req: ExecuteEsimReqType,
  ): any {
    const FUNCTION_URL = 'v1/payments/esim/subscription/execute';

    const requestData = this.executeEsimReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.executeEsimRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getOrderedeSIMList(
    req: GetOrderedeSIMReqType,
  ): APIResponseT<GetOrderedeSIMResType> {
    const FUNCTION_URL = `v1/payments/hoi/eSIM/orders/status/${req.orderReference}`;

    const params = this.orderedeSIMReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        params,
      );
      return Promise.resolve(this.orderedeSIMRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPackagesConsumption(
    req: GetEsimPackagesListReqType,
  ): APIResponseT<GetPackagesConsumptionResType> {
    const FUNCTION_URL = 'v1/payments/hoi/eSIM/package-consumption';

    const params = this.getPackagesConsumptionReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        params,
      );
      return Promise.resolve(this.getPackagesConsumptionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getEsimAddOnsPackagesList(
    req: GetEsimAddOnsPackagesListReqType,
  ): APIResponseT<GetEsimPackagesListResType> {
    const FUNCTION_URL = 'v1/payments/hoi/eSIM/AddOns/package-lists';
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
      return Promise.resolve(this.getEsimAddOnsPackagesListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateEsimAddOns(
    req: ValidateEsimAddOnsReqType,
  ): any {
    const FUNCTION_URL = 'v1/payments/esim/AddOns/subscription/validate';

    const requestData = this.validateEsimAddOnsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.validateEsimAddOnsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeEsimAddOns(
    req: ExecuteEsimAddOnsReqType,
  ): any {
    const FUNCTION_URL = 'v1/payments/esim/AddOns/subscription/execute';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
      );
      return Promise.resolve(this.executeEsimAddOnsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTelecomTransactionsList(req: GetProductDescriptionResType): any {
    const FUNCTION_URL = `v1/consumers/wallets/${req.walletNumber}/international-telecom-recharge`;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        {},
        {},
        req,
      );
      return Promise.resolve(this.getTransactionsListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Hoi;
