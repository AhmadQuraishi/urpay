// @flow
import type {
  APIHeaderType,
  APIResponseType,
  CallAPITypes,
  ReactQueryOptionsTypes,
} from 'urpay/types';
import type { APIConstantsInterface } from 'src/api/_constants.types';
import type { APIResponseStructureType } from 'urpay/utils/types';

import { getUserWallets } from 'src/redux/redux.selectors';
import { RootReducer } from '../../../../../App';
import type {
  GetESimCountryListReqType,
  GetESimCountryListResType,
  GetESimRegionsListReqType,
  GetESimRegionsListResType,
  GetESimPackagesListReqType,
  GetESimPackagesListResType,
  GetESimNetworksListReqType,
  GetESimNetworksListResType,
  ValidateESimReqType,
  ValidateESimResType,
  ExecuteESimReqType,
  ExecuteESimResType,
  GetOrderedESimReqType,
  GetOrderedESimResType,
  GetPackagesConsumptionReqType,
  GetPackagesConsumptionResType,
  GetESimAddOnsPackagesListReqType,
  GetESimAddOnsPackagesListResType,
  ValidateESimAddOnsReqType,
  ValidateESimAddOnsResType,
  ExecuteESimAddOnsReqType,
  ExecuteESimAddOnsResType,
} from '../types';

interface ESimInterface {
  getEsimCountryList(
    req: GetESimCountryListReqType
  ): Promise<{ body: GetESimCountryListResType | null } & APIResponseType>;
  getEsimRegionsList(
    req: GetESimRegionsListReqType
  ): Promise<{ body: GetESimRegionsListResType | null } & APIResponseType>;
  getEsimPackgesList(
    params: GetESimPackagesListReqType
  ): Promise<{ body: GetESimPackagesListResType | null } & APIResponseType>;
  getEsimNetworksList(
    req: GetESimNetworksListReqType
  ): Promise<{ body: GetESimNetworksListResType | null } & APIResponseType>;
  validateEsim(
    req: ValidateESimReqType
  ): Promise<{ body: ValidateESimResType | null } & APIResponseType>;
  executeEsim(
    req: ExecuteESimReqType
  ): Promise<{ body: ExecuteESimResType | null } & APIResponseType>;
  getOrderedeSIMList(
    req: GetOrderedESimReqType
  ): Promise<{ body: GetOrderedESimResType | null } & APIResponseType>;
  getPackagesConsumption(
    req: GetPackagesConsumptionReqType
  ): Promise<{ body: GetPackagesConsumptionResType | null } & APIResponseType>;
  getEsimAddOnsPackagesList(
    req: GetESimAddOnsPackagesListReqType
  ): Promise<
    { body: GetESimAddOnsPackagesListResType | null } & APIResponseType
  >;
  validateEsimAddOns(
    req: ValidateESimAddOnsReqType
  ): Promise<{ body: ValidateESimAddOnsResType | null } & APIResponseType>;
  executeEsimAddOns(
    req: ExecuteESimAddOnsReqType
  ): Promise<{ body: ExecuteESimAddOnsResType | null } & APIResponseType>;
  getTransactionsList(params: {
    limit: number;
    offset: number;
    transactionRequestType: string;
  }): Promise<any>;
}

/**
 * E-Sim API implementation
 */
class ESimAPI implements ESimInterface {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  validate: (res: APIResponseStructureType['header']) => any;

  constructor(
    validationFunction: (res: APIResponseStructureType['header']) => any,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface
  ) {
    this.validate = validationFunction;
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  // Helper method to process common response validation
  private processResponse<T>(res: any): { body: T | null } & APIResponseType {
    const error = this.validate(res.header);
    if (error !== null) {
      return {
        withError: true,
        errorCode: error,
        body: null,
      };
    }
    return {
      withError: false,
      body: res.body,
    };
  }

  // Generic request handler
  private async makeRequest<T>(
    method: 'get' | 'post' | 'put' | 'delete',
    url: string,
    data: any = {},
    headers: APIHeaderType = {} as APIHeaderType
  ): Promise<{ body: T | null } & APIResponseType> {
    try {
      const response = await this.CallAPI(
        method,
        {
          url,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        method === 'get' ? {} : data, // body for post/put
        headers,
        method === 'get' ? data : {}, // params for get
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      return this.processResponse<T>(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getEsimCountryList(
    req: GetESimCountryListReqType
  ): Promise<{ body: GetESimCountryListResType | null } & APIResponseType> {
    return this.makeRequest<GetESimCountryListResType>(
      'get',
      'v1/payments/hoi/eSIM/country-lists',
      {
        pageSize: req.pageSize?.toString(),
        page: req.page?.toString(),
      }
    );
  }

  async getEsimRegionsList(
    req: GetESimRegionsListReqType
  ): Promise<{ body: GetESimRegionsListResType | null } & APIResponseType> {
    return this.makeRequest<GetESimRegionsListResType>(
      'get',
      'v1/payments/hoi/eSIM/region-lists',
      {
        pageSize: req.pageSize?.toString(),
        page: req.page?.toString(),
      }
    );
  }

  async getEsimPackgesList(
    params: GetESimPackagesListReqType
  ): Promise<{ body: GetESimPackagesListResType | null } & APIResponseType> {
    return this.makeRequest<GetESimPackagesListResType>(
      'get',
      'v1/payments/hoi/eSIM/package-lists',
      params
    );
  }

  async getEsimNetworksList(
    req: GetESimNetworksListReqType
  ): Promise<{ body: GetESimNetworksListResType | null } & APIResponseType> {
    return this.makeRequest<GetESimNetworksListResType>(
      'get',
      'v1/payments/hoi/eSIM/network-lists',
      req
    );
  }

  async validateEsim(
    req: ValidateESimReqType
  ): Promise<{ body: ValidateESimResType | null } & APIResponseType> {
    return this.makeRequest<ValidateESimResType>(
      'post',
      'v1/payments/esim/subscription/validate',
      req
    );
  }

  async executeEsim(
    req: ExecuteESimReqType
  ): Promise<{ body: ExecuteESimResType | null } & APIResponseType> {
    return this.makeRequest<ExecuteESimResType>(
      'post',
      'v2/payments/esim/subscription/execute',
      req
    );
  }

  async getOrderedeSIMList(
    req: GetOrderedESimReqType
  ): Promise<{ body: GetOrderedESimResType | null } & APIResponseType> {
    return this.makeRequest<GetOrderedESimResType>(
      'get',
      `v1/payments/hoi/eSIM/orders/status/${req.orderReference}`,
      req
    );
  }

  async getPackagesConsumption(
    req: GetPackagesConsumptionReqType
  ): Promise<{ body: GetPackagesConsumptionResType | null } & APIResponseType> {
    return this.makeRequest<GetPackagesConsumptionResType>(
      'get',
      'v1/payments/hoi/eSIM/package-consumption',
      req
    );
  }

  async getEsimAddOnsPackagesList(
    req: GetESimAddOnsPackagesListReqType
  ): Promise<
    { body: GetESimAddOnsPackagesListResType | null } & APIResponseType
  > {
    return this.makeRequest<GetESimAddOnsPackagesListResType>(
      'get',
      'v1/payments/hoi/eSIM/AddOns/package-lists',
      req
    );
  }

  async validateEsimAddOns(
    req: ValidateESimAddOnsReqType
  ): Promise<{ body: ValidateESimAddOnsResType | null } & APIResponseType> {
    return this.makeRequest<ValidateESimAddOnsResType>(
      'post',
      'v1/payments/esim/AddOns/subscription/validate',
      req
    );
  }

  async executeEsimAddOns(
    req: ExecuteESimAddOnsReqType
  ): Promise<{ body: ExecuteESimAddOnsResType | null } & APIResponseType> {
    return this.makeRequest<ExecuteESimAddOnsResType>(
      'post',
      'v2/payments/esim/AddOns/subscription/execute',
      req
    );
  }

  async getTransactionsList(params: {
    limit: number;
    offset: number;
    transactionRequestType: string;
  }): Promise<any> {
    const userWallets = getUserWallets(RootReducer.getState());
    const walletId = userWallets?.[0]?.id;

    if (!walletId) {
      throw new Error('No wallet found');
    }

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: `v1/consumers/wallets/${walletId}/transactions`,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {}, // body
        {} as APIHeaderType, // header
        params, // params
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      return response;
    } catch (e) {
      throw e;
    }
  }
}

export default ESimAPI;
