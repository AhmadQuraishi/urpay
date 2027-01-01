
import type {APIConstantsInterface} from 'urpay/api/_constants.types';
import type {APIHeaderType} from 'urpay/utils/types';
import MarketplaceMapping from 'src/v2/features/marketplace/api/marketplace.mapping';
import {getIsGiftMode} from 'src/v2/features/marketplace/util/index';
import {
  AddDMPSplitWishlistReqType,
  DeleteDMPSplitWishlistReqType,
  GetCategoriesReqType,
  GetMarketplaceTokenReqType,
  GetDMPSplitTopProductsReqType,
  GetDMPSplitWishlistReqType,
  GetProductsListReqType,
  GetDMPSplitCartTotalReqType,
  UpdateRemoveDMPSplitCartReqType,
  GetDMPSplitCartDetailsReqType,
  DMPCancelOrderReqType,
  GiftHistoryReqType,
  GiftDetailsReqType,
  GiftOpenedReqType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import type {
  AddDMPSplitCartReqType,
  LoadCreateDMPSplitCartReqType,
  GetProductDetailReqType,
  getStoreFrontsReqType,
  GetDMPOrderHistoryReqType,
  GetDMPOrderHistoryDetailReqType,
  UpdateItemInCartReqType,
  InitiatePaymentReqType,
  ExecutePaymentReqType,
  PostCartReorderReqType,
  GetDMPInquiryReqType,
  ApplyPromoCodeReqType,
  RemovePromoCodeReqType,
  GetDMPOrderHistoryResType,
  GetProductDetailResType,
  getStoreFrontsResType,
  MarketplaceAPIResponseType,
  AddDMPSplitWishlistResType,
  ValidateMemberMobileReqType,
  CheckEligibilityForEGiftReqType,
  GetGiftUserDetailsByMobileReqType,
  DMPCartResponse,
  DMPOrderHistoryProductsResponse,
  DMPWishlistItem,
  DMPCartTotalResponse,
  UpdateItemInCartResType,
  GiftHistoryResType,
  GetMarketplaceCategoriesResType,
  SearchItem,
  ProductNotificationStatusInquiryReqType,
  ProductNotificationStatusInquiryResType,
  ProductNotifyMeResType,
  ProductNotifyMeReqType,
  MPGetDefaultDeliveryAddressReqType,
  GetAttributeOptions,
  GetAttributeOptionsResType,
  GetDeliveryAddressListReqType,
  MarketplaceProductType,
  DeliveryAddressResType,
  UpdateDeliveryAddressReqType,
  CreateDeliveryAddressReqType,
  ReturnEligibilityResponseType,
  ReturnType,
  ReturnRequestResponseType,
  GetDMPInquiryResType,
  GiftDetailsResType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {RootReducer} from 'src/../App';

import {CallAPITypes, GetIsGiftMode} from 'urpay/types';
import AppContext from 'urpay/utils/AppContext';
import type {APIResponseType} from 'src/types/utils/index.ts';
import {Util} from 'src/util/index';
import {CartType} from 'src/v2/features/marketplace/util/types';
import type {DeleteDeliveryAddressReqType} from './marketplace.types';

class MarketplaceAPI extends MarketplaceMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;
  GetIsGiftMode: GetIsGiftMode;
  constructor(validationFunction: any, callAPI: CallAPITypes, Constants: any) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
    this.GetIsGiftMode = getIsGiftMode;
  }

  async getMarketplaceToken(req: GetMarketplaceTokenReqType): any {
    if (AppContext.getDMPAuthorization()) {
      return Promise.resolve(AppContext.getDMPAuthorization());
    }
    const FUNCTION_URL = 'v1/marketplace/generate/token';

    const requestData = this.getMarketplaceTokenReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.getMarketplaceTokenRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCategories(req: GetCategoriesReqType): Promise<
    {
      body: GetMarketplaceCategoriesResType | null;
    } & MarketplaceAPIResponseType
  > {
    const requestData = this.getCategoriesRequest(req);
    const params = new URLSearchParams({
      ...requestData,
      fields:
        'items[id,name,custom_attributes,is_active,level,include_in_menu,children,parent_id]',
    });

    const FUNCTION_URL = `v1/marketplace/categories/list?${params.toString()}`;

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr
      );
      return Promise.resolve(this.getDMPSplitCategoriesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getAttributeOptions(req: GetAttributeOptions): Promise<
    {
      body: GetAttributeOptionsResType | null;
    } & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = `v1/marketplace/rest/V1/products/attribute-options?attributeCode=${
      req.attributeCode
    }`;
    const requestData = this.getAttributeOptionsRequest(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(response.body);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDMPSplitTopProducts(req: GetDMPSplitTopProductsReqType) {
    const currentPage = req.currentPage || 1;
    const pageSize = req.pageSize || 20;
    const FUNCTION_URL = `v1/marketplace/rest/V1/search?searchCriteria[requestName]=advanced_search_container&searchCriteria[currentPage]=${currentPage}&searchCriteria[pageSize]=${pageSize}&searchCriteria[filterGroups][0][filters][0][field]=status&searchCriteria[filterGroups][0][filters][0][value]=1&searchCriteria[filterGroups][0][filters][0][conditionType]=eq&searchCriteria[filterGroups][1][filters][0][conditionType]=eq&searchCriteria[filterGroups][1][filters][0][field]=bestseller&searchCriteria[filterGroups][1][filters][0][value]=1&searchCriteria[filterGroups][2][filters][0][conditionType]=finset&searchCriteria[filterGroups][2][filters][0][field]=channel&searchCriteria[filterGroups][2][filters][0][value]=Neoleap-URPay-wallet-Digital-Products`;

    const requestData = this.getDMPSplitTopProductsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getDMPSplitTopProductsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDMPSplitWishlist(
    req: GetDMPSplitWishlistReqType,
    invalidateCache: boolean = false,
    type_id
  ): Promise<
    {
      items: DMPWishlistItem[];
      total_count: number;
    } & MarketplaceAPIResponseType
  > {
    const currentPage = req.currentPage || 1;
    const pageSize = req.pageSize || 20;
    let FUNCTION_URL = `v1/marketplace/rest/V1/wishlist?searchCriteria=[]&searchCriteria[currentPage]=${currentPage}&searchCriteria[pageSize]=${pageSize}&searchCriteria[sortOrders][0][field]=added_at&searchCriteria[sortOrders][0][direction]=DESC`;
    if (type_id) {
      FUNCTION_URL +=
        '&searchCriteria[filterGroups][0][filters][3][condition_type]=eq&searchCriteria[filterGroups][0][filters][3][field]=type_id&searchCriteria[filterGroups][0][filters][3][value]=' +
        type_id;
    }
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        {},
        {timeout: Util.RemoteConfig.getGeneralTimeout()},
        invalidateCache
      );
      return Promise.resolve(this.getDMPSplitWishlistRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addDMPSplitWishlist(req: AddDMPSplitWishlistReqType): Promise<
    {
      body: AddDMPSplitWishlistResType;
    } & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = 'v1/marketplace/rest/V1/wishlist';

    const requestData = this.addDMPSplitWishlistReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.addDMPSplitWishlistRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deleteDMPSplitWishlist(req: DeleteDMPSplitWishlistReqType): any {
    const FUNCTION_URL = `v1/marketplace/rest/V1/wishlist/${req.itemId}?searchCriteria=[]`;

    const requestData = this.deleteDMPSplitWishlistReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.deleteDMPSplitWishlistRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getProducts(
    req: GetProductsListReqType
  ): Promise<{products: SearchItem[]; total_count: number}> {
    try {
      const FUNCTION_URL = 'v1/marketplace/rest/V1/search';
      const requestData = this.getProductsListRequest(req);
      const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve({
        products: response?.body?.items ?? [],
        total_count: response?.body?.total_count ?? 0,
      });
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getProductDetail(
    req: GetProductDetailReqType,
    config: {
      staleTimeInMinutes?: number | void;
      invalidateCache: boolean | void;
    }
  ): Promise<
    {
      body: GetProductDetailResType | null;
    } & MarketplaceAPIResponseType
  > {
    const sku = encodeURIComponent(req.sku);
    const FUNCTION_URL = `v1/marketplace/rest/V1/products/${sku}${req.useParent ? '?use_parent=1' : ''}`;

    const msgRqHdr: APIHeaderType = {};
    const {staleTimeInMinutes, invalidateCache = false} = config ?? {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        {},
        {timeout: Util.RemoteConfig.getGeneralTimeout()},
        invalidateCache,
        staleTimeInMinutes && {
          staleTime: staleTimeInMinutes * 60 * 1000,
        }
      );
      return this.getProductDetailRes(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getStoreFronts(
    req: getStoreFrontsReqType,
    config: {staleTimeInMinutes?: number | void; invalidateCache: boolean}
  ): Promise<
    {
      body: getStoreFrontsResType | null;
    } & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = `v1/marketplace/rest/V1/search?searchCriteria[requestName]=advanced_search_container&searchCriteria[currentPage]=0&searchCriteria[pageSize]=50&searchCriteria[filterGroups][0][filters][0][field]=status&searchCriteria[filterGroups][0][filters][0][value]=1&searchCriteria[filterGroups][0][filters][0][condition_type]=eq&searchCriteria[sortOrders][0][field]=price&searchCriteria[sortOrders][0][direction]=ASC&searchCriteria[filterGroups][2][filters][0][condition_type]=eq&searchCriteria[filterGroups][2][filters][0][field]=family&searchCriteria[filterGroups][2][filters][0][value]=${req.code}&searchCriteria[filterGroups][0][filters][2][field]=product_type_id&searchCriteria[filterGroups][0][filters][2][value]=virtual&groupCountry=1`;
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    const {staleTimeInMinutes, invalidateCache = false} = config ?? {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        {},
        {timeout: Util.RemoteConfig.getGeneralTimeout()},
        invalidateCache,
        staleTimeInMinutes && {
          staleTime: staleTimeInMinutes * 60 * 1000,
        }
      );
      return Promise.resolve(this.getStoreFrontsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async loadCreateDMPSplitCart(req: LoadCreateDMPSplitCartReqType): any {
    const FUNCTION_URL = 'v1/marketplace/rest/V1/carts/mine';
    const requestData = this.loadCreateDMPSplitCartReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        this.GetIsGiftMode()
      );
      return Promise.resolve(this.loadCreateDMPSplitCartRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addDMPSplitCart(req: AddDMPSplitCartReqType): Promise<
    {
      cartId: any;
      body: UpdateItemInCartResType | null;
    } & MarketplaceAPIResponseType
  > {
    const {DMPSplitCart} = RootReducer.getState();
    let cartId =
      req?.quote_id ??
      DMPSplitCart?.cartId ??
      (await this.loadCreateDMPSplitCart({purpose: 'dmpSplitCart'}))?.body
        ?.quote_id;
    const FUNCTION_URL = 'v1/marketplace/rest/V1/carts/mine/items';
    const reqData = {...req, cartId};
    const requestData = this.addDMPSplitCartReq(reqData);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        req?.isGiftCart ? {gift_cart: '1'} : this.GetIsGiftMode()
      );
      return Promise.resolve({...this.addDMPSplitCartRes(response), cartId});
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addDMPSplitBuyNowCart(req: AddDMPSplitCartReqType): Promise<
    {
      body: UpdateItemInCartResType | null;
    } & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = 'v1/marketplace/rest/V1/carts/mine/items';
    const reqData = {...req};
    const requestData = this.addDMPSplitCartReq(reqData);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {
          buy_now: CartType.BuyNow,
          ...this.GetIsGiftMode(),
        }
      );
      return Promise.resolve({...this.addDMPSplitCartRes(response)});
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateItemInCart(req: UpdateItemInCartReqType): Promise<
    {
      body: UpdateItemInCartResType | null;
    } & MarketplaceAPIResponseType
  > {
    const {DMPSplitCart} = RootReducer.getState();
    let cartId =
      req?.cartId ??
      DMPSplitCart?.cartId ??
      (await this.loadCreateDMPSplitCart({purpose: 'dmpSplitCart'}))?.body
        ?.quote_id;

    const FUNCTION_URL = 'v1/marketplace/rest/V1/carts/mine/items';
    const reqData = {...req, cartId};
    const requestData = this.updateItemInCartDMPSplitReq(reqData);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        this.GetIsGiftMode()
      );
      return Promise.resolve(this.updateItemInCartDMPSplitRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateRemoveDMPSplitCart(
    req: UpdateRemoveDMPSplitCartReqType,
    additionalParams: Record<string, any> = {
      buy_now: CartType.Normal,
    }
  ): Promise<any> {
    const FUNCTION_URL = `v1/marketplace/rest/V1/carts/mine/items/${req.itemId}`;
    const requestData = this.updateRemoveDMPSplitCartReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {
          ...additionalParams,
          ...(req?.isGiftCart ? {gift_cart: 1} : null),
        }
      );
      return Promise.resolve(this.updateRemoveDMPSplitCartRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDMPSplitCartDetails(req: GetDMPSplitCartDetailsReqType): Promise<
    {
      body: DMPCartResponse | null;
    } & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = 'v1/marketplace/rest/V1/carts/mine';
    const requestData = this.getDMPSplitCartDetailsReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getDMPSplitCartDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDMPSplitCartTotal(
    req: GetDMPSplitCartTotalReqType,
    additionalParams: Record<string, any> = {
      buy_now: CartType.Normal,
    }
  ): Promise<
    {
      body: DMPCartTotalResponse | null;
    } & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = 'v1/marketplace/rest/V1/carts/mine/totals';
    const requestData = this.getDMPSplitCartTotalReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {...additionalParams},
        msgRqHdr,
        {...requestData, ...this.GetIsGiftMode()}
      );
      return Promise.resolve(this.getDMPSplitCartTotalRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async postCartReorder(req: PostCartReorderReqType): any {
    const FUNCTION_URL = 'v1/marketplace/rest/V1/carts/mine/reorder';
    const requestData = this.postCartReorderReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.postCartReorderRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDMPOrderHistory(req: GetDMPOrderHistoryReqType): Promise<
    {
      body: GetDMPOrderHistoryResType | null;
    } & APIResponseType
  > {
    const pageSize = req.pageSize || 100;
    const currentPage = req.currentPage || 1;
    const status = req.status ?? [];
    const isNotIn = req.isNotIn ?? false;
    const FUNCTION_URL = 'v1/marketplace/rest/V1/urpay-wallet/orders';

    const requestData = this.getDMPOrdersListReq({
      pageSize,
      currentPage,
      status,
      isNotIn,
    });
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getDMPOrderHistoryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getOrderHistoryProducts({
    page = 1,
    pageSize = 8,
    type_id,
  }: {
    page: number;
    pageSize: number;
    type_id?: MarketplaceProductType;
  }): Promise<
    {
      body: DMPOrderHistoryProductsResponse | null;
    } & MarketplaceAPIResponseType
  > {
    // const FUNCTION_URL = `v1 / marketplace / rest / V1 / order - history / products ? searchCriteria[currentPage] = ${ page }& searchCriteria[pageSize]=${ pageSize } `;

    let FUNCTION_URL = `v1/marketplace/rest/V1/order-history/products?searchCriteria[currentPage]=${page}&searchCriteria[pageSize]=${pageSize}`;
    if (type_id) {
      FUNCTION_URL +=
        '&searchCriteria[filterGroups][0][filters][3][condition_type]=eq&searchCriteria[filterGroups][0][filters][3][field]=type_id&searchCriteria[filterGroups][0][filters][3][value]=' +
        type_id;
    }
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        {},
        {}
      );
      return Promise.resolve(this.getDMPOrderHistoryProductsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDMPOrderHistoryDetail(req: GetDMPOrderHistoryDetailReqType): any {
    const incrementId = req.incrementId;

    const FUNCTION_URL = `v1/marketplace/rest/V1/urpay-wallet/order-details/${incrementId}`;

    const requestData = this.getDMPOrderHistoryDetailReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getDMPOrderHistoryDetailRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async initiatePayment(
    req: InitiatePaymentReqType,
    additionalParams: Record<string, any> = {buy_now: CartType.Normal},
    correlationId
  ): any {
    const FUNCTION_URL = 'v1/marketplace/order/payments/initiate';
    const reqData = {...req};
    const requestData = this.initiatePaymentReq(reqData);
    const msgRqHdr: APIHeaderType = {
      'Content-Type': 'application/json',
      correlationId: correlationId,
    };
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {...additionalParams, ...this.GetIsGiftMode()}
      );
      return Promise.resolve(this.initiatePaymentRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async executePayment(req: ExecutePaymentReqType, correlationId): any {
    const FUNCTION_URL = 'v1/marketplace/order/payments/execute';
    const reqData = {...req};
    const requestData = this.executePaymentReq(reqData);
    const msgRqHdr: APIHeaderType = {
      'Content-Type': 'application/json',
      correlationId: correlationId,
    };
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.executePaymentRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async dmpCancelOrder(req: DMPCancelOrderReqType): any {
    const FUNCTION_URL = `v1/marketplace/rest/V1/order/cancel/${req.orderId}`;
    const reqData = {...req};
    const requestData = this.dmpCancelOrderReq(reqData);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.dmpCancelOrderRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getDMPInquiry(
    req: GetDMPInquiryReqType
  ): Promise<GetDMPInquiryResType & MarketplaceAPIResponseType> {
    const FUNCTION_URL = 'v1/marketplace/rest/V1/coupon_codes';
    const requestData = this.getDMPInquiryReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getDMPInquiryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async applyPromoCode(
    req: ApplyPromoCodeReqType,
    additionalParams: Record<string, any> = {
      buy_now: CartType.Normal,
    }
  ): any {
    const FUNCTION_URL = `v1/marketplace/rest/V1/carts/mine/coupons/${encodeURIComponent(req.couponCode)}`;
    const requestData = this.applyCouponCodeReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {...additionalParams, ...this.GetIsGiftMode()}
      );
      return Promise.resolve(this.applyCouponCodeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async removePromoCode(
    req: RemovePromoCodeReqType,
    additionalParams: Record<string, any> = {
      buy_now: CartType.Normal,
    }
  ): any {
    const FUNCTION_URL = 'v1/marketplace/rest/V1/carts/mine/coupons';
    const requestData = this.removeCouponCodeReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {...additionalParams, ...this.GetIsGiftMode()}
      );
      return Promise.resolve(this.removeCouponCodeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateMemberMobile(req: ValidateMemberMobileReqType): any {
    const FUNCTION_URL = 'v1/consumers/display-profile';

    const requestData = this.ValidateMemberMobileReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.ValidateMemberMobileRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async dmpCheckEligibilityForEGift(req: CheckEligibilityForEGiftReqType): any {
    const FUNCTION_URL = 'v1/marketplace/gifts/eligibility';
    const reqData = {...req};
    const requestData = this.checkEligibilityForEGiftReq(reqData);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.checkEligibilityForEGiftRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getGiftUserDetailsByMobile(
    req: GetGiftUserDetailsByMobileReqType
  ): any {
    const FUNCTION_URL = `v1/marketplace/mobiles/${req.mobileNumber}`;
    const requestData = this.getGiftUserDetailsByMobileReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getGiftUserDetailsByMobileRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDMPGiftsHistory(req: GiftHistoryReqType): Promise<
    {
      body: GiftHistoryResType | null;
    } & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = 'v1/marketplace/rest/V1/gifts';
    const requestData = this.giftHistoryReq(req);
    const msgRqHdr: APIHeaderType = {
      customerRole: req.isSender ? 'sender' : 'receiver',
    };
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        true
      );
      return Promise.resolve(this.giftHistoryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDMPGiftDetails(
    req: GiftDetailsReqType
  ): Promise<GiftDetailsResType & MarketplaceAPIResponseType> {
    const FUNCTION_URL = `v1/marketplace/rest/V1/gifts/${req.order_id}`;
    const msgRqHdr: APIHeaderType = {
      'Content-Type': 'application/json',
      customerRole: req.isSender ? 'sender' : 'receiver',
    };
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr
      );
      return Promise.resolve(this.giftDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async dmpMarkEGiftOpened(req: GiftOpenedReqType): any {
    const FUNCTION_URL = `v1/marketplace/rest/V1/gifts/open/${req.order_id}`;
    const reqData = {...req};
    const requestData = this.giftOpenedReq(reqData);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.giftOpenedRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async productNotificationStatusInquiry(
    req: ProductNotificationStatusInquiryReqType
  ): ProductNotificationStatusInquiryResType {
    const sku = encodeURIComponent(req.sku);
    const FUNCTION_URL = `v1/marketplace/rest/V1/product/notifyme/status/${sku}`;
    try {
      const response: ProductNotificationStatusInquiryResType =
        await this.CallAPI(
          'get',
          {
            url: FUNCTION_URL,
            type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
          },
          req,
          {},
          {}
        );
      return Promise.resolve(this.generateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async productNotifyMeForStockStatusUpdate(
    req: ProductNotifyMeReqType
  ): ProductNotifyMeResType {
    const sku = encodeURIComponent(req.sku);
    const FUNCTION_URL = `v1/marketplace/rest/V1/product/notifyme/${sku}`;
    try {
      const response: ProductNotifyMeResType = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        req,
        {},
        {}
      );
      return Promise.resolve(this.generateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async mpGetDefaultDeliveryAddress(
    req: MPGetDefaultDeliveryAddressReqType
  ): Promise<any> {
    const FUNCTION_URL = 'v1/marketplace/delivery-address/default';
    const reqData = {...req};

    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        reqData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createDeliveryAddress(
    req: CreateDeliveryAddressReqType
  ): Promise<
    {body: DeliveryAddressResType | null} & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = 'v1/marketplace/delivery-address';
    return this._callDeliveryAddressAPI('post', FUNCTION_URL, req);
  }

  async updateDeliveryAddress(
    req: UpdateDeliveryAddressReqType
  ): Promise<
    {body: DeliveryAddressResType | null} & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = 'v1/marketplace/delivery-address';
    return this._callDeliveryAddressAPI('put', FUNCTION_URL, req);
  }

  async _callDeliveryAddressAPI(method: string, url: string, req: any) {
    const requestData =
      method === 'put'
        ? this.updateDeliveryAddressReq(req)
        : this.createDeliveryAddressReq(req);

    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};

    try {
      const response = await this.CallAPI(
        method,
        {url, type: this.CONSTANTS.API_URL_TYPES.CONSUMER},
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.deliveryAddressRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDeliveryAddressList(
    req: GetDeliveryAddressListReqType
  ): Promise<DeliveryAddressResType & MarketplaceAPIResponseType> {
    const FUNCTION_URL = 'v1/marketplace/delivery-address/list';
    const requestData = this.getDeliveryAddressListReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.getDeliveryAddressListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deleteDeliveryAddress(
    req: DeleteDeliveryAddressReqType
  ): Promise<
    {body: DeliveryAddressResType | null} & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = 'v1/marketplace/delivery-address';
    const requestData = this.deleteDeliveryAddressReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.deleteDeliveryAddressRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async checkReturnEligibility(req: ReturnType): Promise<
    {
      body: ReturnEligibilityResponseType | null;
    } & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = 'v1/marketplace/returns/eligibility/inquiry';
    const requestData = this.checkReturnEligibilityReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.checkReturnEligibilityRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async submitReturnRequest(req: ReturnType): Promise<
    {
      body: ReturnRequestResponseType | null;
    } & MarketplaceAPIResponseType
  > {
    const FUNCTION_URL = 'v1/marketplace/returns/request';
    const requestData = this.submitReturnRequestReq(req);
    const msgRqHdr: APIHeaderType = {'Content-Type': 'application/json'};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        requestData,
        msgRqHdr
      );
      return Promise.resolve(this.submitReturnRequestRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getVoucherBarcodeImage(incrementId, serialNumber) {
    const FUNCTION_URL = `v1/marketplace/rest/V1/voucher/image/${encodeURIComponent(incrementId)}/${encodeURIComponent(serialNumber)}`;
    const msgRqHdr = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.CONSUMER,
        },
        {},
        msgRqHdr,
        {}
      );
      return {
        withError: false,
        body: response.body,
      };
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default MarketplaceAPI;
