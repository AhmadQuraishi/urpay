import type {APIConstantsInterface} from './_constants.types';
import FoodPickupMapping from './foodPickup.mapping';
import type {APIHeaderType} from '../util/types';
import type {
  addCarReqType,
  AddCartItemReqType,
  arrivingReqType,
  CreateCartReqType,
  customerArrivedReqType,
  ExecutePaymentReqType,
  GetBranchesListReqType,
  GetCategoriesListReqType,
  GetConfigReqType,
  GetDisputeDetailsReqType,
  GetMenuListReqType,
  GetMerchantListReqType,
  GetOrderByIdReqType,
  GetOrderCountReqType,
  GetOrdersListReqType,
  GetProductArrayReqType,
  GetProductInfoReqType,
  GetPromoCodeReqType,
  GetRestaurantsListReqType,
  SearchProductsReqType,
  CancelOrderReqType,
  getCarsListReqType,
  deleteCarReqType,
  addCarToCartReqType,
  getCarByIdReqType,
  updateCarReqType,
  GetListLocationReqType,
  AddLocationReqType,
  GetLocationsReqType,
  DeleteLocationReqType,
  UpdateLocationReqType,
} from './foodPickup.types';

import {
  AddCartItemResType,
  AddNoteReqType,
  ApplyPromoCodeReqType,
  DeletePromoCodeReqType,
  DeleteItemsReqType,
  GetBranchesListByMerchantIDReqType,
  GetCartItemsReqType,
  GetCartReqType,
  GetTotalsReqType,
  PostOrderReqType,
  UpdateCartItemReqType,
  getListLocationReqType,
} from './foodPickup.types';

import {CallAPITypes} from 'urpay/types';

class FoodPickup extends FoodPickupMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getBranchesList(req: GetBranchesListReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/search';

    const requestData = this.getBranchesListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getBranchesListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getCategoriesList(req: GetCategoriesListReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/categories';

    const requestData = this.getCategoriesListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getCategoriesListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getMerchantList(req: GetMerchantListReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/merchants';

    const requestData = this.getMerchantListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getMerchantListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getBranchesListByMerchantId(
    req: GetBranchesListByMerchantIDReqType,
  ): any {
    const FUNCTION_URL = `v1/foodpickup/merchants/${req.merchantId}/branches?searchCriteria=[]`;

    const requestData = this.getBranchesListByMerchantIDReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getBranchesListByMerchantIDRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getMenuList(req: GetMenuListReqType): any {
    const FUNCTION_URL = `v1/foodpickup/merchants/${req.merchantId}/branches/${req.branchId}/menu-assignments/active/now`;

    const requestData = this.getMenuListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.getMenuListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getRestaurantsList(req: GetRestaurantsListReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/products/search';

    const requestData = this.getRestaurantsListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getRestaurantsListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getOrdersList(req: GetOrdersListReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/customer/me/orders';

    const requestData = this.getOrdersListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getOrdersListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getOrderById(req: GetOrderByIdReqType): any {
    const FUNCTION_URL = `v1/foodpickup/customer/me/orders/${req.orderId}`;

    const requestData = this.getOrderByIdReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
      );
      return Promise.resolve(this.getOrderByIdRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getProductInfo(req: GetProductInfoReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/products-info';

    const requestData = this.getProductInfoReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getProductInfoRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getProductArray(req: GetProductArrayReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/products/search';

    const requestData = this.getProductArrayReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getProductArrayRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async searchProducts(req: SearchProductsReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/products/search';

    const requestData = this.searchProductsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.searchProductsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createCart(req: CreateCartReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/cart';

    const requestData = this.createCartReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.createCartRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCartItems(req: GetCartItemsReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/cart/items';

    const requestData = this.getCartItemsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getCartItemsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCart(req: GetCartReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/cart';

    const requestData = this.getCartReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getCartRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addCartItem(req: AddCartItemReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/cart/items';
    const requestData = this.addCartItemReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.addCartItemRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateCartItem(req: UpdateCartItemReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/cart/items';

    const requestData = this.updateCartItemReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.updateCartItemRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deleteItems(req: DeleteItemsReqType): any {
    const FUNCTION_URL = `v1/foodpickup/cart/items/${req.cartId}`;

    const requestData = this.deleteItemsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.deleteItemsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTotals(req: GetTotalsReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/cart/totals';

    const requestData = this.getTotalsReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getTotalsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addNote(req: AddNoteReqType): any {
    const FUNCTION_URL = 'V1/foodpickup/cart/payment-information';

    const requestData = this.addNoteReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.addNoteRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async applyPromoCode(req: ApplyPromoCodeReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/cart/coupons';

    const requestData = this.applyPromoCodeReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.applyPromoCodeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getPromoCode(req: GetPromoCodeReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/cart/coupons';

    const requestData = this.getPromoCodeReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getPromoCodeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deletePromoCode(req: DeletePromoCodeReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/cart/coupons';

    const requestData = this.deletePromoCodeReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.deletePromoCodeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async postOrder(req: PostOrderReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/cart/place-order';

    const requestData = this.postOrderReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.postOrderRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executePayment(req: ExecutePaymentReqType): any {
    const FUNCTION_URL = `v1/foodpickup/customer/me/orders/${req.orderId}/capture-payment`;

    const requestData = this.executePaymentReq(req);
    const msgRqHdr: APIHeaderType = {foodPickupSignature: req.signature};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.executePaymentRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDisputeDetails(req: GetDisputeDetailsReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/disputes';
    const requestData = this.getDisputeDetailsReq(req);

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getDisputeDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async createDispute(req: CreateCartReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/disputes/create';

    const requestData = this.createDisputeReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.createDisputeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getOrderCount(req: GetOrderCountReqType): any {
    const FUNCTION_URL = `v1/foodpickup/customer/me/orders/${req.id}/open-dispute-details`;

    const requestData = this.getOrderCountReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.getOrderCountRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cancelOrder(orderId: CancelOrderReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/customers/orders/status/cancel';

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {orderId: `${orderId}`},
        msgRqHdr,
      );
      return Promise.resolve(this.getCancelOrderRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cancelOrderReasons(): any {
    const FUNCTION_URL = 'v1/foodpickup/customers/orders/cancel_reasons';

    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
      );

      const getReasons = this.getCancelReasonsRes(response);
      return Promise.resolve(getReasons);
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async submitCancelOrderReason({orderId, reason}): any {
    const FUNCTION_URL = `v1/foodpickup/customers/orders/${orderId}/cancel-reason`;

    const msgRqHdr: APIHeaderType = {};
    const reasonRequest = this.getCustomReasonStructure(reason);
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        reasonRequest,
        msgRqHdr,
      );

      return Promise.resolve(response);
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getConfig(req: GetConfigReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/customers/configs';

    const requestData = this.getConfigReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        requestData,
      );
      return Promise.resolve(this.getConfigRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async isArriving(req: arrivingReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/customers/orders/arriving';

    const requestData = this.arrivingReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.arrivingRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async customerArrived(req: customerArrivedReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/customers/orders/arrived';

    const requestData = this.customerArrivedReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.customerArrivedRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async addCar(req: addCarReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/customers/cars';

    const requestData = this.addCarReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.addCarRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCarsList(req: getCarsListReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/customers/cars';

    const requestData = this.getCarListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.getCarListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async deleteCar(req: deleteCarReqType): any {
    const FUNCTION_URL = `v1/foodpickup/customers/car/${req.entity_id}`;

    const requestData = this.deleteCarReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.deleteCarRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async addCarToCart(req: addCarToCartReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/cart/consumer-car';

    const requestData = this.addCarToCartReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.addCarToCartRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCarById(req: getCarByIdReqType): any {
    const FUNCTION_URL = `v1/foodpickup/customers/cars/${req.entity_id}`;

    const requestData = this.getCarByIdReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.getCarByIdRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateCar(req: updateCarReqType): any {
    const FUNCTION_URL = `v1/foodpickup/customers/cars/${req.entity_id}`;

    const requestData = this.updateCarReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.updateCarReq(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getLocationList(req: GetListLocationReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/customers/location';

    const requestData = this.getListLocationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.getListLocationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addLocation(req: AddLocationReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/customers/location';

    const requestData = this.addLocationReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.addLocationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLocations(req: GetLocationsReqType): any {
    const FUNCTION_URL = 'v1/foodpickup/customers/location';

    const requestData = this.getLocationReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.getLocationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deleteLocation(req: DeleteLocationReqType): any {
    const FUNCTION_URL = `v1/foodpickup/customers/location/${req.entity_id}`;

    const requestData = this.deleteLocationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        {},
        msgRqHdr,
        {},
      );
      return Promise.resolve(this.deleteLocationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateLocation(req: UpdateLocationReqType): any {
    const FUNCTION_URL = `v1/foodpickup/customers/location/${req.entity_id}`;

    const requestData = this.updateLocationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.FOODPICKUP,
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.updateLocationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default FoodPickup;
