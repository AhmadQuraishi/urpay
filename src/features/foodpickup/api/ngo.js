// @flow

import getTestId from 'urpay/utils/getTestId';
import type {APIConstantsInterface} from 'src/api/_constants.types';
import NGOMapping from './ngo.mapping';
import type {APIHeaderType} from 'urpay/utils/types';
import type {
  FetchMenuCategoriesReqType,
  FetchMenuItemsReqType,
  GetCuisinesReqType,
  GetItemDetailsReqType,
  GetNgoTokenReqType,
  GetOrderHistoryReqType,
  FindShopByBranchIdReqType,
  GetOrderDetailsReqType,
  GetRestaurantListReqType,
  GetRestaurantListResType,
  GetBranchesListNGOReqType,
  CancelUserOrderReqType,
  ValidateCartReqType,
  ValidateCartResType,
  GetLastOrderReqType,
  GetSearchBranchesListNGOReqType,
  GetNGOConfigurationsReqType,
  UserOrderReceivedReqType,
  DeleteUserCarResType,
  GetCarAssetsReqType,
  AddNewLocationReqType,
  AddNewLocationResType,
  GetLocationsListReqType,
  GetLocationsListResType,
  DeleteLocationReqType,
  DeleteLocationResType,
  UpdateLocationReqType,
  UpdateLocationResType,
  GetLastOrderResType,
} from './ngo.types';
import {
  AddUserCarReqType,
  CheckPromoCodeReqType,
  CheckPromoCodeResType,
  GetUserCarsReqType,
  RateOrderReqType,
  RejectionReasonsReqType,
  UserCarArrivedReqType,
} from './ngo.types';

import {CallAPITypes} from 'urpay/types';
import AppContext from 'urpay/utils/AppContext';
import {Util} from 'urpay/utils/index';

class Ngo extends NGOMapping {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: CallAPITypes, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getNGOToken(req: GetNgoTokenReqType): any {
    const itemEntitled = Util.Functions.IsItemEntitled(
      Util.Constants.ITEM_ENTITLEMENTS.NGO_FOOD_PICKUP
    ).entitled;

    if (!itemEntitled) {
      const FUNCTION_URL = 'v1/foodpickup/ngo/generate/token';

      if (AppContext.getNGOAuthorization()) {
        return Promise.resolve(AppContext.getNGOAuthorization());
      }
      const requestData = this.getNGOTokenReq(req);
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
          {}
        );
        return Promise.resolve(this.getNGOTokenRes(response));
      } catch (e) {
        return Promise.reject(e);
      }
    }
  }

  async getRestaurantList(req: GetRestaurantListReqType): any {
    const FUNCTION_URL = 'api/v2/fetchShops';

    const requestData = this.getRestaurantReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.getRestaurantRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getCuisines(req: GetCuisinesReqType): any {
    const FUNCTION_URL = 'api/v2/cuisines';

    const requestData = this.getCuisinesReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getCuisinesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async findShopByBranchId(req: FindShopByBranchIdReqType): any {
    const FUNCTION_URL = `api/v2/findShop/${req.branch_id}`;

    const requestData = this.findShopByBranchIdReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.findShopByBranchIdRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async fetchMenuItems(req: FetchMenuItemsReqType): any {
    const FUNCTION_URL = 'api/v2/fetchMenuItems';

    const requestData = this.fetchMenuItemsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );

      return Promise.resolve(this.fetchMenuItemsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async fetchMenuCategories(req: FetchMenuCategoriesReqType): any {
    const FUNCTION_URL = 'api/v2/fetchMenuCategories';

    const requestData = this.fetchMenuCategoriesReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.fetchMenuCategoriesRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getItemDetails(req: GetItemDetailsReqType): any {
    const FUNCTION_URL = `api/v2/fetchMenuItem/${req.menu_id}`;

    const requestData = this.getItemDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getItemDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getOrderHistory(req: GetOrderHistoryReqType): any {
    const FUNCTION_URL = 'api/v2/order';

    const requestData = this.GetOrderHistoryReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        true
      );
      return Promise.resolve(this.GetOrderHistoryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getDeliveredOrders(req: GetOrderHistoryReqType): any {
    const FUNCTION_URL = 'api/v2/order';

    const requestData = this.GetOrderHistoryReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.GetDeliveredOrdersRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async CancelUserOrder(req: CancelUserOrderReqType): any {
    const FUNCTION_URL = 'api/v2/order/cancel';

    const requestData = this.CancelUserOrderReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.CancelUserOrderRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getRejectionReasons(req: RejectionReasonsReqType): any {
    const FUNCTION_URL = `api/v2/rejection-reasons-user?status=${req.status}`;

    const requestData = this.RejectionReasonsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.RejectionReasonsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getOrderDetailsByID(req: GetOrderDetailsReqType): any {
    const FUNCTION_URL = `api/v2/order/${req.orderId}`;

    const requestData = this.GetOrderDetailsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        true
      );
      return Promise.resolve(this.GetOrderDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getRateReasons(req: GetOrderDetailsReqType): any {
    const FUNCTION_URL = `api/v2/rate/reasons`;

    const requestData = this.GetRateReasonsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.GetRateReasonsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async rateOrder(req: RateOrderReqType): any {
    const FUNCTION_URL = `api/v2/rate/${req.orderId}`;

    const requestData = this.RateOrderReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.RateOrderRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getNGOConfigurations(req: GetNGOConfigurationsReqType): any {
    const FUNCTION_URL = 'api/v2/check-update';

    const requestData = this.GetNGOConfigurationsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        true
      );
      return Promise.resolve(this.GetNGOConfigurationsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getSearchBranchesListNGO(req: GetSearchBranchesListNGOReqType): any {
    const FUNCTION_URL = 'api/v3/search';

    const requestData = this.getSearchBranchesListNGOReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.getSearchBranchesListNGORes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async validateCart(req: ValidateCartReqType): ValidateCartResType {
    const FUNCTION_URL = 'api/v2/order/calculate';

    const requestData = this.validateCartReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.validateCartRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async placeOrder(req: any): any {
    const FUNCTION_URL = 'api/v2/order';

    const requestData = this.placeOrderReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.placeOrderRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async initiatePaymentNGO(req: any): any {
    const FUNCTION_URL = 'walletapp/v1/foodpickup/ngo/initiate-payment';

    const requestData = this.initiatePaymentNGOReq(req);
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
        {}
      );
      return Promise.resolve(this.initiatePaymentNGORes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async confirmPaymentNGO(req: any): any {
    const FUNCTION_URL = 'walletapp/v1/foodpickup/ngo/confirm-payment';

    const requestData = this.confirmPaymentNGOReq(req);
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
        {}
      );
      return Promise.resolve(this.confirmPaymentNGORes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async userOrderReceived(req: UserOrderReceivedReqType): any {
    const FUNCTION_URL = 'api/v2/order/delivered';

    const requestData = this.UserOrderReceivedReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.UserOrderReceivedRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async userCarArrived(req: UserCarArrivedReqType): any {
    const FUNCTION_URL = 'api/v2/order/arrived';

    const requestData = this.UserCarArrivedReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.UserCarArrivedRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getCarAssets(req: GetCarAssetsReqType): any {
    const FUNCTION_URL = 'api/v2/car/assets';

    const requestData = this.GetCarAssetsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.GetCarAssetsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async deleteUserCar(req: DeleteUserCarResType): any {
    const FUNCTION_URL = `api/v2/car/${req.carId}`;

    const requestData = this.DeleteUserCarReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.DeleteUserCarRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async getUserCars(req: GetUserCarsReqType): any {
    const FUNCTION_URL = 'api/v2/car';

    const requestData = this.GetUserCarsReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.GetUserCarsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
  async addUserCar(req: AddUserCarReqType): any {
    const FUNCTION_URL = 'api/v2/car';

    const requestData = this.AddUserCarReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.AddUserCarRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async checkPromoCode(req: CheckPromoCodeReqType): CheckPromoCodeResType {
    const FUNCTION_URL = `api/v2/coupon/check-coupon?code=${req.code}&vendor_object_id=${req.vendor_id}&branch_object_id=${req.branch_id}&total_order_price=${req.total_order_price}`;

    const requestData = this.CheckPromoCodeReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.CheckPromoCodeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addNewLocation(req: AddNewLocationReqType): AddNewLocationResType {
    const FUNCTION_URL = 'api/v2/user/location';

    const requestData = this.AddNewLocationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.AddNewLocationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLocationsList(
    req: GetLocationsListReqType
  ): GetLocationsListResType {
    const FUNCTION_URL = `api/v2/user/location`;

    const requestData = this.GetLocationsListReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.GetLocationsListRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async deleteLocation(req: DeleteLocationReqType): any {
    const FUNCTION_URL = `api/v2/user/location/${req.locationId}`;

    const requestData = this.DeleteLocationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'delete',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.DeleteLocationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async updateLocation(req: UpdateLocationReqType): UpdateLocationResType {
    const FUNCTION_URL = `api/v2/user/location/${req.locationId}`;

    const requestData = this.UpdateLocationReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        requestData,
        msgRqHdr,
        {}
      );
      return Promise.resolve(this.UpdateLocationRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getLastOrder(req: GetLastOrderReqType): GetLastOrderResType {
    const FUNCTION_URL = `api/v2/order/last-order`;

    const requestData = this.GetLastOrderReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.NGO,
        },
        {},
        msgRqHdr,
        requestData
      );
      return Promise.resolve(this.GetOrderDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default Ngo;
