
import getTestId from 'urpay/utils/getTestId';
import AppContext from 'urpay/utils/AppContext';
import type {APIResponseStructureType, APIResponseType} from 'urpay/utils/types';
import type {
  AddNewLocationReqType,
  AddNewLocationResType,
  CancelUserOrderReqType,
  CheckPromoCodeReqType,
  CheckPromoCodeResType,
  ConfirmPaymentNGOReqType,
  ConfirmPaymentNGOResType,
  DeleteLocationReqType,
  DeleteLocationResType,
  DeleteUserCarResType,
  FetchMenuCategoriesReqType,
  FetchMenuCategoriesResType,
  FetchMenuItemsReqType,
  FetchMenuItemsResType,
  FindShopByBranchIdReqType,
  FindShopByBranchIdResType,
  GetCarAssetsReqType,
  GetCarAssetsResType,
  GetCuisinesResType,
  GetItemDetailsReqType,
  GetItemDetailsResType,
  GetLastOrderReqType,
  GetLastOrderResType,
  GetLocationsListReqType,
  GetLocationsListResType,
  GetNGOConfigurationsResType,
  GetNgoTokenResType,
  GetOrderDetailsResType,
  GetOrderHistoryResType,
  GetRateReasonsResType,
  GetRestaurantListResType,
  GetSearchBranchesListNGOResType,
  GetUserCarsResType,
  InitiatePaymentNGOReqType,
  InitiatePaymentNGOResType,
  PlaceOrderReqType,
  PlaceOrderResType,
  RateOrderReqType,
  RateOrderResType,
  UpdateLocationReqType,
  UpdateLocationResType,
  UserOrderReceivedResType,
  ValidateCartReqType,
  ValidateCartResType,
  RejectionReasonsResType,
  CancelUserOrderResType,
} from './ngo.types';
import {
  AddUserCarReqType,
  AddUserCarResType,
  RejectionReasonsReqType,
  UserCarArrivedReqType,
  UserCarArrivedResType,
} from './ngo.types';
import { Util } from 'urpay/utils';

class NGOMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getNGOTokenReq(req: any) {
    return {
      purpose: req.purpose,
    };
  }

  getNGOTokenRes(
    res: any,
  ): {body: GetNgoTokenResType | null} & APIResponseType {
    const body = res.body.data.body.data;
    const header = res.header;
    const validate = null;
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    AppContext.setNGOAuthorization(`${body?.type}${body?.token}`);
    return {
      withError: false,
      body: {token: body.token, type: body.type},
    };
  }

  getRestaurantReq(req: any) {
    return {
      lat: req.lat,
      lng: req.lng,
      paginated: req.paginated,
      limit: req.limit,
      page: req.page,
      distance: req.distance,
      query: req.query,
      address: req.address,
      vendor_id: req.vendor_id,
      sort_by: req.sort_by,
      cuisine_ids: req.cuisine_ids,
      has_menus: req.has_menus,
    };
  }

  getRestaurantRes(
    res: any,
  ): {body: GetRestaurantListResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body.shops.data.map((shop) => ({
        id: shop.id,
        cover_image_path: shop.cover_image_path,
        open: shop.open,
        name: shop.name ? shop.name : shop.name_ar,
        name_ar: shop.name_ar ? shop.name_ar : shop.name,
        phone: shop.phone,
        street: shop.street ? shop.street : shop.street_ar,
        distance: shop.distance,
        has_offer: shop.has_offer,
        street_ar: shop.street_ar ? shop.street_ar : shop.street,
        location: shop.location,
        lat: shop.lat,
        lng: shop.lng,
        radius: shop.radius,
        collection_methods: shop.collection_methods,
        isopen: shop.isopen,
        cuisines: shop.cuisines,
        vendor: {
          vendor_id: shop.vendor_id,
          name: shop.vendor.name ? shop.vendor.name : shop.vendor.name_ar,
          name_ar: shop.vendor.name_ar ? shop.vendor.name_ar : shop.vendor.name,
          is_foodics: shop.vendor.is_foodics,
          is_americana: shop.vendor.is_americana,
          image: shop.vendor.image,
          ngo: shop.vendor.ngo,
          prep_time: shop.vendor.prep_time,
          avatar: shop.vendor.avatar,
          cuisines_translated: shop.vendor.cuisines_translated,
        },
        rate: shop?.rate,
      })),
    };
  }

  getCuisinesReq(req: any) {
    return {};
  }

  getCuisinesRes(
    res: any,
  ): {body: GetCuisinesResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body.items.map((item) => ({
        id: item.id,
        name: item.name ? item.name : item.name_ar,
        name_ar: item.name_ar ? item.name_ar : item.name,
        image_path: item.image_path,
      })),
    };
  }

  findShopByBranchIdReq(req: FindShopByBranchIdReqType) {
    return {
      branch_id: req.branch_id,
    };
  }

  findShopByBranchIdRes(
    res: any,
  ): {body: FindShopByBranchIdResType | null} & APIResponseType {
    const body = res.body.data.shop;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        id: body.id,
        name: body.name ? body.name : body.name_ar,
        name_ar: body.name_ar ? body.name_ar : body.name,
        street: body.street ? body.street : body.street_ar,
        street_ar: body.street_ar ? body.street_ar : body.street,
        open: body.open,
        isopen: body.isopen,
        cover_image_path: body.cover_image_path,
        location: body.location,
        lat: body.lat,
        lng: body.lng,
        cuisines: body.cuisines,
        distance: body.distance,
        has_offer: body.has_offer,
        available_offer: {
          addons_object_id: body?.available_offer?.addons_object_id,
          filter_resource_by: body?.available_offer?.filter_resource_by,
          has_max_discount_value: body?.available_offer?.has_max_discount_value,
          has_minimum_purchase_amount:
            body?.available_offer?.has_minimum_purchase_amount,
          has_minimum_quantity_of_items:
            body?.available_offer?.has_minimum_quantity_of_items,
          id: body?.available_offer?.id,
          is_limited_number_of_items_in_offer:
            body?.available_offer?.is_limited_number_of_items_in_offer,
          is_limited_offer_addons:
            body?.available_offer?.is_limited_offer_addons,
          is_limited_resource: body?.available_offer?.is_limited_resource,
          max_discount_value: body?.available_offer?.max_discount_value,
          minimum_purchase_amount:
            body?.available_offer?.minimum_purchase_amount,
          minimum_quantity_of_items:
            body?.available_offer?.minimum_quantity_of_items,
          number_of_items_allowed:
            body?.available_offer?.number_of_items_allowed,
          offer_inside_shop_image:
            body?.available_offer?.offer_inside_shop_image,
          offer_msg: {
            ar: body?.available_offer?.offer_msg.ar,
            en: body?.available_offer?.offer_msg.en,
          },
          offer_startup_image: body?.available_offer?.offer_startup_image,
          offer_type: body?.available_offer?.offer_type,
          resource_object_ids: body?.available_offer?.resource_object_ids,
          resource_objects: body?.available_offer?.resource_objects,
          resource_operation: body?.available_offer?.resource_operation,
          resource_type: body?.available_offer?.resource_type,
          value: body?.available_offer?.value,
        },
        closure_time: {
          closes_in: body?.closure_time?.closes_in,
          next_close: body?.closure_time?.next_close,
          next_open: body?.closure_time?.next_open,
          opens_in: body?.closure_time?.opens_in,
        },
        order_rate_count: body?.order_rate_count,
        rate: body?.rate,
        vendor: {
          name: body?.vendor?.name ? body?.vendor?.name : body?.vendor?.name_ar,
          name_ar: body?.vendor?.name_ar
            ? body?.vendor?.name_ar
            : body?.vendor?.name,
          image: body?.vendor?.image,
          avatar: body?.vendor?.avatar,
          id: body?.vendor?.id,
          prep_time: body?.vendor?.prep_time,
        },
      },
    };
  }

  fetchMenuItemsReq(req: FetchMenuItemsReqType) {
    return {
      lat: req.lat,
      lng: req.lng,
      lang: req.lang,
      paginated: req.paginated,
      limit: req.limit,
      page: req.page,
      query: req.query,
      vendor_id: req.vendor_id,
      branch_id: req.branch_id,
      category_id: req.category_id,
    };
  }

  fetchMenuItemsRes(
    res: any,
  ): {body: FetchMenuItemsResType | null} & APIResponseType {
    const body = res.body.data.menuItems;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body.data?.map((item) => ({
        id: item.id,
        name: item.name ? item.name : item.name_ar,
        name_ar: item.name_ar ? item.name_ar : item.name,
        details: item.details ? item.details : item.details_ar,
        details_ar: item.details_ar ? item.details_ar : item.details,
        price: item.price,
        price_before: item?.price_before,
        calories: item.calories,
        has_details: item?.has_details,
        has_offer: item?.has_offer,
        offer_message: {
          ar: item?.offer_message?.ar,
          en: item?.offer_message?.en,
        },
        img: item.img,
        category: {
          id: item.category?.id,
          vendor_id: item.category?.vendor_id,
          name: item.category?.name
            ? item.category?.name
            : item.category?.name_ar,
          name_ar: item.category?.name_ar
            ? item.category?.name_ar
            : item.category?.name,
        },
        addons_group: item?.addons_group?.map((x) => ({
          name_en: x.addons_group?.name_en
            ? x.addons_group?.name_en
            : x.addons_group?.name_ar,
          name_ar: x.addons_group?.name_ar
            ? x.addons_group?.name_ar
            : x.addons_group?.name_en,
          name: x.addons_group?.name
            ? x.addons_group?.name
            : x.addons_group?.name_ar,
        })),
        addons: item?.addons?.map((elm) => ({
          id: elm?.id,
          name_en: elm?.name_en ? elm?.name_en : elm?.name_ar,
          name_ar: elm?.name_ar ? elm?.name_ar : elm?.name_en,
          calories: elm?.calories,
          price: elm?.price,
          min: elm?.min,
          max: elm?.max,
          name: elm?.name ? elm?.name : elm?.name_ar,
        })),
        vendor: {
          avatar: item?.vendor?.avatar,
          branches: item?.vendor?.branches.map((branch) => ({
            id: branch?.id,
            name: branch?.name ? branch?.name : branch?.name_ar,
            name_ar: branch?.name_ar ? branch?.name_ar : branch?.name,
            street: branch?.street ? branch?.street : branch?.street_ar,
            street_ar: branch?.street_ar ? branch?.street_ar : branch?.street,
            cover_image: branch?.cover_image,
            open: branch?.open,
            lat: branch?.lat,
            lng: branch?.lng,
            distance: branch?.distance,
          })),
        },
      })),
    };
  }

  fetchMenuCategoriesReq(req: FetchMenuCategoriesReqType) {
    return {
      paginated: req.paginated,
      limit: req.limit,
      page: req.page,
      query: req.query,
      vendor_id: req.vendor_id,
      branch_id: req.branch_id,
      with_products: req.with_products,
      lang: req.lang,
    };
  }

  fetchMenuCategoriesRes(
    res: any,
  ): {body: FetchMenuCategoriesResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body.menuCategories.data.map((item) => ({
        id: item.id,
        vendor_id: item.vendor_id,
        name: item.name ? item.name : item.name_ar,
        name_ar: item.name_ar ? item.name_ar : item.name,
        ref_id: item.ref_id,
        visible_items_count: item.visible_items_count,
        hidden_items_count: item.hidden_items_count,
      })),
    };
  }

  getItemDetailsReq(req: GetItemDetailsReqType) {
    return {
      menu_id: req.menu_id,
      vendor_id: req.vendor_id,
      branch_id: req.branch_id,
    };
  }
  getItemDetailsRes(
    res: any,
  ): {body: GetItemDetailsResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    const branchInfo = body.vendor?.branches?.map((branch) => ({
      name: branch.name ? branch.name : branch.name_ar,
      name_ar: branch.name_ar ? branch.name_ar : branch.name,
      distance: branch.distance,
      location: branch.location,
      lat: branch.lat,
      lng: branch.lng,
      branch_id: branch.id,
    }));
    //sample data
    return {
      withError: false,
      body: {
        id: body.id,
        name: body.name ? body.name : body.name_ar,
        name_ar: body.name_ar ? body.name_ar : body.name,
        details: body.details ? body.details : body.details_ar,
        details_ar: body.details_ar ? body.details_ar : body.details,
        price: body.price,
        price_before: body?.price_before,
        has_offer: body?.has_offer,
        offer_message: body?.offer_message,
        calories: body.calories,
        img: body.img,
        addons_group: body.addons_group,
        vendor: {
          name: body.vendor?.name ? body.vendor?.name : body.vendor?.name_ar,
          vendor_id: body.vendor?.id,
          name_ar: body.vendor?.name_ar
            ? body.vendor?.name_ar
            : body.vendor?.name,
          branch: branchInfo,
        },
      },
    };
  }

  GetOrderHistoryReq(req: any) {
    return req;
  }

  GetOrderHistoryRes(
    res: any,
  ): {body: GetOrderHistoryResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        orders: body?.data?.orders?.data?.map((order) => ({
          car: order.car,
          createdAt: order.created_at,
          id: order.id,
          incrementId: order.id,
          locationX: order.branch.lng,
          locationY: order.branch.lat,
          branchLocationX: order.branch.lng,
          branchLocationY: order.branch.lat,
          merchantAddress: order.branch.street
            ? order.branch.street
            : order.branch.street_ar,
          merchantAddressAr: order.branch.street_ar
            ? order.branch.street_ar
            : order.branch.street,
          merchantLogo: order.vendor.avatar,
          merchantName: order.branch.name
            ? order.branch.name
            : order.branch.name_ar,
          merchantNameAr: order.branch.name_ar
            ? order.branch.name_ar
            : order.branch.name,
          orderDetails: order.details.map((detail) => ({
            createdAt: detail?.created_at,
            menuAddons: detail?.addons,
            menuImg: detail?.menu.img,
            menuName: detail?.menu.name
              ? detail?.menu.name
              : detail?.menu.name_ar,
            menuNameAr: detail?.menu.name_ar
              ? detail?.menu.name_ar
              : detail?.menu.name,
            menuPrice: detail?.menu.price,
            menuQuantity: detail?.qty,
          })),
          orderId: order.id,
          orderStatus: order.status,
          orderRate: order?.order_rate,
          readyForRating: order?.ready_for_rating,
          price: order.price,
          preperationTime: order.prep_time,
          restaurantRejectMessage: order.reject_message,
          serial: order.serial,
          status: order.status,
          totalAmount: order.price,
          updatedAt: order.updated_at,
          userCancelMessage: order.user_reject_message,
        })),
        currentPage: body?.data?.orders?.current_page,
        fromPage: body?.data?.orders?.from,
        lastPage: body?.data?.orders?.last_page,
        total: body?.data?.orders?.total,
      },
    };
  }

  GetDeliveredOrdersReq(req: any) {
    return req;
  }

  GetDeliveredOrdersRes(
    res: any,
  ): {body: GetOrderHistoryResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        orders: body?.data?.orders?.data?.map((order) => ({
          id: order?.id,
          titleEn: order?.branch?.name,
          titleAr: order?.branch?.name_ar,
          imageURL: order?.vendor?.avatar,
          price: order?.price,
        })),
      },
    };
  }

  GetOrderDetailsReq(req: any) {
    return req;
  }
  GetOrderDetailsRes(
    res: any,
  ): {body: GetOrderDetailsResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        order: {
          arrivedAt: body.data.order.arrived_at,
          car: body.data.order.car,
          createdAt: body.data.order.created_at,
          id: body.data.order.id,
          incrementId: body.data.order.id,
          locationLat: body.data.order.branch.lat,
          locationLng: body.data.order.branch.lng,
          branchLocationX: body.data.order.branch.lng,
          branchLocationY: body.data.order.branch.lat,
          merchantAddress: body.data.order.branch.street
            ? body.data.order.branch.street
            : body.data.order.branch.street_ar,
          merchantAddressAr: body.data.order.branch.street_ar
            ? body.data.order.branch.street_ar
            : body.data.order.branch.street,
          merchantLogo: body.data.order.vendor.avatar,
          vendorId: body.data.order.vendor_id,
          merchantName: body.data.order.branch.name
            ? body.data.order.branch.name
            : body.data.order.branch.name_ar,
          merchantNameAr: body.data.order.branch.name_ar
            ? body.data.order.branch.name_ar
            : body.data.order.branch.name,
          orderDetails: body.data.order.details.map((detail) => ({
            addonPrice: detail?.addon_price,
            createdAt: detail?.created_at,
            menuAddons: detail?.addons,
            menuImg: detail?.menu.img,
            menuName: detail?.menu.name
              ? detail?.menu.name
              : detail?.menu.name_ar,
            menuNameAr: detail?.menu.name_ar
              ? detail?.menu.name_ar
              : detail?.menu.name,
            menuPrice: detail?.menu?.price,
            menuQuantity: detail?.qty,
            priceBefore: detail?.summary?.total_item_price_before_discount,
            priceBeforeWithAddons:
              detail?.summary?.total_item_price_before_discount +
                detail?.summary?.total_addons_price_before_discount || 0,
            priceAfterWithAddons:
              detail?.summary?.total_item_price_after_discount_with_all_addons,
            summary: detail?.summary,
            addons: detail?.addons,
            menu: detail?.menu,
          })),
          orderNote: body.data.order.instructions,
          orderId: body.data.order.id,
          orderRate: body?.data?.order?.order_rate,
          orderStatus: body.data.order.status,
          orderType: body.data.order.type,
          preperationTime: body.data.order.branch.vendor.prep_time,
          paidAt: body.data.order.paid_at,
          restaurantRejectMessage: body.data.order.reject_message,
          readyForRating: body?.data?.order?.ready_for_rating,
          serial: body.data.order.serial,
          status: body.data.order.status,
          summary: body.data.order.summary,
          totalAmount: body.data.order.price,
          updatedAt: body.data.order.updated_at,
          userCancelMessage: body.data.order.user_reject_message,
        },
      },
    };
  }

  GetRateReasonsReq(req: any) {
    return req;
  }
  GetRateReasonsRes(
    res: any,
  ): {body: GetRateReasonsResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = null;
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body?.data?.rating_reasons?.map((reason) => ({
        description_ar: reason?.description_ar,
        description_en: reason?.description_en,
        linked_reasons: reason?.linked_reasons?.map((linkedReason) => ({
          reason_des_ar: linkedReason?.reason_des_ar,
          reason_des_en: linkedReason?.reason_des_en,
          id: linkedReason?.id,
        })),
        weight: reason?.weight,
      })),
    };
  }

  RateOrderReq(req: RateOrderReqType) {
    return {
      order_rate: req.orderRate,
      rating_reasons: req.ratingReasons,
    };
  }
  RateOrderRes(res: any): {body: RateOrderResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = null;
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body,
    };
  }

  CancelUserOrderReq(req: any) {
    return {
      id: req.orderId,
      cancel_reason: req.cancelReason,
    };
  }
  CancelUserOrderRes(
    res: any,
  ): {body: CancelUserOrderResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body.order,
    };
  }

  RejectionReasonsReq(req: RejectionReasonsReqType) {
    return req;
  }
  RejectionReasonsRes(
    res: any,
  ): {body: RejectionReasonsResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body?.map((reason) => ({
        status: reason.status,
        title_ar: reason.title_ar,
        title_en: reason.title_en,
      })),
    };
  }

  GetNGOConfigurationsReq(req: any) {
    return req;
  }
  GetNGOConfigurationsRes(
    res: any,
  ): {body: GetNGOConfigurationsResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = null;

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        workerInterval: body.data.worker_interval,
        limitUserDistanceToArrive: body.data.limit_user_distance_to_arrive,
        limitUserTime: body.data.limit_user_time,
        orderTime: body.data.order_time,
        maxLocations: body.data.max_locations,
      },
    };
  }

  getSearchBranchesListNGOReq(req: any) {
    return req;
  }
  getSearchBranchesListNGORes(
    res: any,
  ): {body: GetSearchBranchesListNGOResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = null;
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      total: body?.data?.branches?.total,
      body: body?.data?.branches?.data?.map((branch) => ({
        branchId: branch.id,
        logoUrl: branch.vendor.avatar,
        merchantName: branch.name ? branch.name : branch.name_ar,
        merchantNameAr: branch.name_ar ? branch.name_ar : branch.name,
        street: branch.street ? branch.street : branch.street_ar,
        streetAr: branch.street_ar ? branch.street_ar : branch.street,
        status: branch.isopen,
        distance: branch.distance || 0,
        preparationTime: branch.vendor.prep_time,
        phone: branch.phone,
        lat: branch.lat,
        lng: branch.lng,
        radius: branch.radius,
        createdAt: branch.created_at,
        collectionMethod: branch.collection_method,
        isOpen: branch.isopen,
        cuisines: branch.cuisines,
        coverImagePath: branch.cover_image_path,
        merchantId: branch.vendor.id,
        companyNameInBank: branch.vendor.company_name_in_bank,
        bankAccount: branch.vendor.bank_account,
        image: branch.vendor.image,
        ngo: branch.ngo,
        prepTime: branch.vendor.prep_time,
        editMenu: branch.vendor.has_ability_for_edit_menu,
        locationX: branch.lat,
        locationY: branch.lng,
        backgroundUrl: branch.vendor.image,
        branchCity: branch.city.name ? branch.city.name : branch.city.nameAr,
        branchCityAr: branch.city.nameAr
          ? branch.city.nameAr
          : branch.city.name,
        branchStreet: branch.street ? branch.street : branch.street_ar,
        branchStreetAr: branch.street_ar ? branch.street_ar : branch.street,
        brandName: branch.vendor.name
          ? branch.vendor.name
          : branch.vendor.name_ar,
        brandNameAr: branch.vendor.name_ar
          ? branch.vendor.name_ar
          : branch.vendor.name,
        rate: branch?.rate,
      })),
      menus: body?.data?.menus?.data,
    };
  }
  validateCartReq(req: ValidateCartReqType) {
    return req;
  }
  validateCartRes(res: any): {body: ValidateCartResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    const summary = body?.data?.summary;
    return {
      withError: false,
      body: {
        total_discount: summary?.total_discount,
        total_price_before_discount: summary?.total_price_before_discount,
        total_price_after_discount: summary.total_price_after_discount,
        total_price_after_vat: summary?.total_price_after_vat,
        cash_back_value: summary?.cash_back_value,
        cash_back_type: summary?.cash_back_type,
        vat_value: summary?.vat_value,
        delivery_value: summary?.delivery_value,
        cartItems: body?.data?.items,
        available_offers: body?.data?.available_offers
      },
    };
  }

  placeOrderReq(req: PlaceOrderReqType) {
    return req;
  }
  placeOrderRes(res: any): {body: PlaceOrderResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  UserOrderReceivedReq(req: any) {
    return {
      id: req.orderId,
    };
  }
  UserOrderReceivedRes(
    res: any,
  ): {body: UserOrderReceivedResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        order: {
          arrivedAt: body.data.order.arrived_at,
          car: body.data.order.car,
          createdAt: body.data.order.created_at,
          id: body.data.order.id,
          incrementId: body.data.order.id,
          locationX: body.data.order.branch.lng,
          locationY: body.data.order.branch.lat,
          branchLocationX: body.data.order.branch.lng,
          branchLocationY: body.data.order.branch.lat,
          merchantAddress: body.data.order.branch.street,
          merchantAddressAr: body.data.order.branch.street_ar,
          merchantLogo: body.data.order.vendor.avatar,
          merchantName: body.data.order.branch.name,
          merchantNameAr: body.data.order.branch.name_ar,
          orderDetails: body.data.order.details.map((detail) => ({
            createdAt: detail.created_at,
            menuAddons: detail.menu.addons,
            menuImg: detail.menu.img,
            menuName: detail.menu.name,
            menuNameAr: detail.menu.name_ar,
            menuPrice: detail.menu.price,
            menuQuantity: detail.qty,
          })),
          orderNote: body.data.order.instructions,
          orderId: body.data.order.id,
          orderStatus: body.data.order.status,
          preperationTime: body.data.order.branch.vendor.prep_time,
          restaurantRejectMessage: body.data.order.reject_message,
          status: body.data.order.status,
          totalAmount: body.data.order.price,
          type: body.data.order.type,
          updatedAt: body.data.order.updated_at,
          userCancelMessage: body.data.order.user_reject_message,
        },
      },
    };
  }

  initiatePaymentNGOReq(req: InitiatePaymentNGOReqType) {
    return {
      sourceWalletNumber: req.sourceWalletNumber,
      orderId: req.orderId,
      orderCurrency: req.orderCurrency,
      merchantBrandNameAr: req.merchantBrandNameAr,
      merchantBrandNameEn: req.merchantBrandNameEn,
    };
  }
  initiatePaymentNGORes(
    res: any,
  ): {body: InitiatePaymentNGOResType} & APIResponseType {
    const body = res.body.data.body;
    const header = res.body.data.header;
    const http_header = res.body.data.http_header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        otpReference: body.otpReference,
        otpToken: http_header.otpToken,
      },
    };
  }
  confirmPaymentNGOReq(req: ConfirmPaymentNGOReqType) {
    return {
      sourceWalletNumber: req.sourceWalletNumber,
      orderId: req.orderId,
      orderCurrency: req.orderCurrency,
      merchantBrandNameAr: req.merchantBrandNameAr,
      merchantBrandNameEn: req.merchantBrandNameEn,
      otpReference: req.otpReference,
      otp: req.otp,
    };
  }
  confirmPaymentNGORes(
    res: any,
  ): {body: ConfirmPaymentNGOResType} & APIResponseType {
    const body = res.body.data.body;
    const header = res.body.data.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {},
    };
  }

  UserCarArrivedReq(req: any) {
    return {
      id: req.orderId,
    };
  }
  UserCarArrivedRes(
    res: any,
  ): {body: UserCarArrivedResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        order: {
          arrivedAt: body.data.order.arrived_at,
          car: body.data.order.car,
          createdAt: body.data.order.created_at,
          id: body.data.order.id,
          incrementId: body.data.order.id,
          locationX: body.data.order.branch.lng,
          locationY: body.data.order.branch.lat,
          branchLocationX: body.data.order.branch.lng,
          branchLocationY: body.data.order.branch.lat,
          merchantAddress: body.data.order.branch.street,
          merchantAddressAr: body.data.order.branch.street_ar,
          merchantLogo: body.data.order.vendor.avatar,
          merchantName: body.data.order.branch.name,
          merchantNameAr: body.data.order.branch.name_ar,
          orderDetails: body.data.order.details.map((detail) => ({
            createdAt: detail.created_at,
            menuAddons: detail.menu.addons,
            menuImg: detail.menu.img,
            menuName: detail.menu.name,
            menuNameAr: detail.menu.name_ar,
            menuPrice: detail.menu.price,
            menuQuantity: detail.qty,
          })),
          orderNote: body.data.order.instructions,
          orderId: body.data.order.id,
          orderStatus: body.data.order.status,
          preperationTime: body.data.order.branch.vendor.prep_time,
          restaurantRejectMessage: body.data.order.reject_message,
          status: body.data.order.status,
          totalAmount: body.data.order.price,
          type: body.data.order.type,
          updatedAt: body.data.order.updated_at,
          userCancelMessage: body.data.order.user_reject_message,
        },
      },
    };
  }

  GetCarAssetsReq(req: GetCarAssetsReqType) {
    return req;
  }

  GetCarAssetsRes(res: any): {body: GetCarAssetsResType} & APIResponseType {
    const body = res.body.data;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        colors: body.colors.map((color) => ({
          id: color.id,
          name: color.name,
          name_ar: color.name_ar,
          color: color.color,
        })),
        types: body.types.map((type) => ({
          id: type.id,
          name: type.name,
          name_ar: type.name_ar,
          image: type.image,
        })),
        makes: body.makes.map((make) => ({
          id: make.id,
          name: make.name,
          name_ar: make.name_ar,
          image: make.image,
        })),
      },
    };
  }

  DeleteUserCarReq(req: any) {
    return {};
  }
  DeleteUserCarRes(
    res: any,
  ): {body: DeleteUserCarResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      status: res.status,
      msg: res.msg,
      body: body.data,
    };
  }

  GetUserCarsReq(req: any) {
    return {};
  }
  GetUserCarsRes(
    res: any,
  ): {body: GetUserCarsResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body.data,
    };
  }
  AddUserCarReq(req: AddUserCarReqType) {
    return req;
  }
  AddUserCarRes(res: any): {body: AddUserCarResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        car_make_id: body.car_make_id,
        car_type_id: body.car_type_id,
        car_color_id: body.car_color_id,
        name: body.name,
        plate: body.plate,
        is_default: body.is_default,
      },
    };
  }

  CheckPromoCodeReq(req: CheckPromoCodeReqType) {
    return req;
  }
  CheckPromoCodeRes(
    res: any,
  ): {body: CheckPromoCodeResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: {
          status: res.status,
          msg: res.msg,
        },
      };
    }
    return {
      withError: false,
      body: {
        id: body.id,
        amount_after_discount: body.amount_after_discount,
        code: body.code,
        code_type: body.code_type,
        coupon_campaign_id: body.coupon_campaign_id,
        created_at: body.created_at,
        updated_at: body.updated_at,
        discount_value: body.discount_value,
        has_cash_back: body.has_cash_back,
        has_max_discount_value: body.has_max_discount_value,
        is_active: body.is_active,
        max_discount_value: body.max_discount_value,
        order_id: body.order_id,
        total_order_price: body.total_order_price,
        value: body.value,
      },
    };
  }

  AddNewLocationReq(req: AddNewLocationReqType) {
    return req;
  }
  AddNewLocationRes(
    res: any,
  ): {body: AddNewLocationResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: {
          status: res.status,
          msg: res.msg,
        },
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  GetLocationsListReq(req: GetLocationsListReqType) {
    return req;
  }
  GetLocationsListRes(
    res: any,
  ): {body: GetLocationsListResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: {
          status: res.status,
          msg: res.msg,
        },
      };
    }
    return {
      withError: false,
      body: body?.data || [],
    };
  }

  DeleteLocationReq(req: DeleteLocationReqType) {
    return req;
  }
  DeleteLocationRes(
    res: any,
  ): {body: DeleteLocationResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: {
          status: res.status,
          msg: res.msg,
        },
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
  UpdateLocationReq(req: UpdateLocationReqType) {
    return req;
  }
  UpdateLocationRes(
    res: any,
  ): {body: UpdateLocationResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: {
          status: res.status,
          msg: res.msg,
        },
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  GetLastOrderReq(req: GetLastOrderReqType) {
    return req;
  }
  GetLastOrderRes(
    res: any,
  ): {body: GetLastOrderResType | null} & APIResponseType {
    const body = res.body.data;
    const header = res.header;

    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: {
          status: res.status,
          msg: res.msg,
        },
      };
    }
    return {
      withError: false,
      body: body?.order || {},
    };
  }
}

export default NGOMapping;
