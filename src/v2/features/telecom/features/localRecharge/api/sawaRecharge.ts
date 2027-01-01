// @flow
import uuid from 'react-native-uuid';

import {type CallAPITypes} from 'src/types';
import {Util} from 'src/util';
import SharedMapping from 'src/api/index.mapping';

import type {
  APIResponseT,
  ProviderstReqType,
  ProviderstResType,
  RecentRechargedNumbersReqType,
  RecentRechargedNumbersResType,
  ReorderDetailsReqType,
  ReorderDetailsResType,
  ReorderTransactionsReqType,
  ReorderTransactionsResType,
  SawaExecuteReqType,
  SawaExecuteResType,
  SawaRechargeInterface,
  SawaValidateReqType,
  SawaValidateResType,
  STCValidateReqType,
  STCValidateResType,
  TelecomCatalogsReqType,
  TelecomCatalogsResType,
  TelecomProductsListReqType,
  TelecomProductsListResType,
} from './sawaRecharge.types';

import { RootReducer } from '../../../../../../../App';

class SawaRecharge extends SharedMapping implements SawaRechargeInterface {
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

  async getSawaRechargeFee(
    req: STCValidateReqType
  ): APIResponseT<SawaValidateResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v2/payments/sawa-recharge/validate',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        {xRequestId: uuid.v4()}
      );
      return Promise.resolve(
        this.apiResponseHandler<SawaValidateResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeSawaRechargeFee(
    req: STCValidateResType
  ): APIResponseT<SawaExecuteResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v2/payments/sawa-recharge/execute',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        {xRequestId: uuid.v4()},
        {},
        {timeout: Util.RemoteConfig.getPaymentTimeout()}
      );
      return Promise.resolve(
        this.apiResponseHandler<SawaExecuteResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getRecentRechargedNumbers(
    req: RecentRechargedNumbersReqType
  ): APIResponseT<RecentRechargedNumbersResType> {
    const FUNCTION_URL = `v2/consumers/wallets/${req.walletNumber}/recent-recharged-numbers?transactionRequestType=${req.transactionRequestType}`;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HOI,
        },
        {},
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<RecentRechargedNumbersResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTelecomCatalogsList(
    req: TelecomCatalogsReqType
  ): APIResponseT<TelecomCatalogsResType> {
    const FUNCTION_URL = `v2/productCatalog/providers/${req.providerCode}/catalogs`;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<TelecomCatalogsResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTelecomProductsList(
    req: TelecomProductsListReqType
  ): APIResponseT<TelecomProductsListResType> {
    const FUNCTION_URL = `v2/productCatalog/catalogs/${req.catalogId}/products`;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<TelecomProductsListResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getProviders(req: ProviderstReqType): APIResponseT<ProviderstResType> {
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: 'v2/productCatalog/providers',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<ProviderstResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateZainRechargeFee(
    req: SawaValidateReqType
  ): APIResponseT<SawaValidateResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/zain-topup/validate',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        {xRequestId: uuid.v4()},
        {}
      );
      return Promise.resolve(
        this.apiResponseHandler<SawaValidateResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeZainRechargeFee(
    req: SawaExecuteReqType
  ): APIResponseT<SawaExecuteResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/zain-topup/execute',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        {xRequestId: uuid.v4()},
        {},
        {timeout: Util.RemoteConfig.getPaymentTimeout()}
      );
      return Promise.resolve(
        this.apiResponseHandler<SawaExecuteResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateMobilyRechargeFee(
    req: SawaValidateReqType
  ): APIResponseT<SawaValidateResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/mobily-topup/validate',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        {xRequestId: uuid.v4()}
      );
      return Promise.resolve(
        this.apiResponseHandler<SawaValidateResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeMobilyRechargeFee(
    req: SawaExecuteReqType
  ): APIResponseT<SawaExecuteResType> {
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: 'v1/payments/mobily-topup/execute',
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        {xRequestId: uuid.v4()}
      );
      return Promise.resolve(
        this.apiResponseHandler<SawaExecuteResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getReorderTransactions(
    req: ReorderTransactionsReqType
  ): APIResponseT<ReorderTransactionsResType> {
    const {UserWallets} = RootReducer.getState() || {};
    const FUNCTION_URL = `v1/consumers/wallets/${UserWallets[0]?.id}/transactions`;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<ReorderTransactionsResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getReorderDetails(
    req: ReorderDetailsReqType
  ): APIResponseT<ReorderDetailsResType> {
    const FUNCTION_URL = 'v2/productCatalog/reorder-details';
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {},
        req
      );
      return Promise.resolve(
        this.apiResponseHandler<ReorderDetailsResType>(response)
      );
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default SawaRecharge;
