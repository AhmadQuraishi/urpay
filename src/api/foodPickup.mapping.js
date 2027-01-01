import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  arrivingResType,
  customerArrivedReqType,
  customerArrivedResType,
  GetConfigReqType,
  addCarReqType,
  addCarResType,
  addCarToCartReqType,
  addCarToCartResType,
  deleteCarReqType,
  deleteCarResType,
  GetConfigResType,
  addPromoCodeReqType,
  addPromoCodeResType,
  CreateDisputeReqType,
  CreateDisputeResType,
  ExecutePaymentReqType,
  GetBranchesListResType,
  getCarByIdReqType,
  getCarByIdResType,
  getCarsListReqType,
  getCarsListResType,
  GetCategoriesListResType,
  GetDisputeDetailsReqType,
  GetDisputeDetailsResType,
  GetMenuListResType,
  GetMerchantListResType,
  GetOrderByIdReqType,
  GetOrderByIdResType,
  GetOrderCountReqType,
  GetOrderCountResType,
  GetOrdersListReqType,
  GetOrdersListResType,
  GetProductArrayReqType,
  GetProductArrayResType,
  GetProductInfoReqType,
  GetProductInfoResType,
  GetPromoCodeResType,
  GetRestaurantsListReqType,
  GetRestaurantsListResType,
  SearchProductsReqType,
  SearchProductsResType,
  cancelOrderResType,
  cancelReasonResType,
  updateCarReqType,
  updateCarResType,
  GetListLocationReqType,
  GetListLocationResType,
  AddLocationReqType,
  AddLocationResType,
  DeleteLocationReqType,
  DeleteLocationResType,
  UpdateLocationReqType,
  UpdateLocationResType,
  GetBranchesListNGOResType,
} from './foodPickup.types';
import {
  AddCartItemResType,
  AddNoteResType,
  arrivingReqType,
  ApplyPromoCodeResType,
  DeletePromoCodeResType,
  CreateCartResType,
  DeleteItemsResType,
  GetCartItemsResType,
  GetCartResType,
  GetMenuListReqType,
  GetTotalsResType,
  PostOrderResType,
  UpdateCartItemResType,
  GetLocationsReqType,
  GetLocationsResType,
} from './foodPickup.types';

import moment from 'moment';
import {Util} from 'urpay/utils';
import i18n from '../i18next/i18n';

class FoodPickupMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getBranchesListReq(req: any) {
    // let params = {
    //   'searchCriteria[pageSize]': req.pageSize ? req.pageSize : 200,
    // };
    return req;
  }
  getBranchesListRes(
    res: any,
  ): {body: GetBranchesListResType | null} & APIResponseType {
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
      body: body?.data?.items?.map((item) => ({
        branchId: item.branch_id,
        branchName: item.branch_name,
        merchantId: item.merchant.merchant_id,
        merchantName: item.branch_name,
        locationX: item.branch_location_x,
        locationY: item.branch_location_y,
        logoUrl: item.merchant.logo,
        backgroundUrl: item.merchant.background,
        category: item.merchant.category,
        branchBuildingNo: item.branch_building_number,
        branchRegionName: item.branch_region_name,
        branchCity: item.branch_city,
        branchStreet: item.branch_street,
        description: item.description,
        openTime: item.shop_open_time,
        closeTime: item.shop_close_time,
        status: item.daily_status,
        distance: item.distance || 0,
        brandName: item.merchant.brand_name,
        preparationTime: item.preparation_time,
      })),
    };
  }

  getCategoriesListReq(req: any) {
    return req;
  }
  getCategoriesListRes(
    res: any,
  ): {body: GetCategoriesListResType | null} & APIResponseType {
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
    let categoriesList = [];
    body.data.forEach((item) => {
      item.children_data.forEach((category) => {
        categoriesList.push({
          CategoryId: category.id,
          CategoryName: category.name,
          CategoryImage: category.image,
        });
      });
    });
    return {
      withError: false,
      body: categoriesList,
    };
  }

  getMerchantListReq(req: any) {
    return req;
  }
  getMerchantListRes(
    res: any,
  ): {body: GetMerchantListResType | null} & APIResponseType {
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
      body: body.data[0].items.map((item) => ({
        merchantId: item.merchant_id,
        merchantName: item.brand_name,
        logoUrl: item.logo,
        backgroundUrl: item.background,
        category: item.category,
        address: item.address,
        description: item.description,
      })),
    };
  }

  getBranchesListByMerchantIDReq(req: any) {
    return req;
  }
  getBranchesListByMerchantIDRes(
    res: any,
  ): {body: GetMerchantListResType | null} & APIResponseType {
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
      body: body.data.items.map((item) => ({
        branchId: item.branch_id,
        branchName: item.branch_name,
        merchantId: item.merchant.merchant_id,
        merchantName: item.branch_name,
        locationX: item.branch_location_x,
        locationY: item.branch_location_y,
        logoUrl: item.merchant.logo,
        backgroundUrl: item.merchant.background,
        category: item.merchant.category,
        branchBuildingNo: item.branch_building_number,
        branchRegionName: item.branch_region_name,
        branchCity: item.branch_city,
        branchStreet: item.branch_street,
        description: item.description,
        openTime: item.shop_open_time,
        closeTime: item.shop_close_time,
        status: item.daily_status,
        distance: item.distance || 0,
        brandName: item.merchant.brand_name,
        preparationTime: item.preparation_time,
      })),
    };
  }

  getMenuListReq(req: GetMenuListReqType): * {
    return {
      merchantId: req.merchantId,
      branchId: req.branchId,
    };
  }
  getMenuListRes(
    res: any,
  ): {body: GetMenuListResType | null} & APIResponseType {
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
      body: body.data[0].items.map((item) => ({
        MenuTitle: item.title,
        MenuProductIds: item.product_ids,
      })),
    };
  }

  getRestaurantsListReq(req: GetRestaurantsListReqType): * {
    let params = {};
    if (req.categoryId) {
      params = {
        'searchCriteria[filter_groups][0][filters][0][field]': 'category_id',
        'searchCriteria[filter_groups][0][filters][0][value]': req.categoryId,
      };
    } else if (req.name) {
      params = {
        'searchCriteria[filter_groups][0][filters][0][field]': 'name',
        'searchCriteria[filter_groups][0][filters][0][value]': req.name,
      };
    } else {
      params = {
        searchCriteria: '[]',
        'searchCriteria[sortOrders][0][field]': 'created_at',
      };
    }
    return params;
  }
  getRestaurantsListRes(
    res: any,
  ): {body: GetRestaurantsListResType | null} & APIResponseType {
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
      body: body.data.items.map((item) => ({
        merchantName: item.merchantName,
        logoUrl: item.merchantLogo,
        branchBuildingNo: item.branchBuildingNo,
        branchStreet: item.branchStreet,
        branchRegionName: item.branchRegionName,
        branchCity: item.branchCity,
        backgroundUrl: item.backgroundImage,
        description: item.description,
        openTime: item.openTime,
        closeTime: item.closeTime,
        branchId: item.branchId,
      })),
    };
  }

  getOrdersListReq(req: GetOrdersListReqType): * {
    let params = {};
    if (req.ascendingSort) {
      params = {
        'searchCriteria[sortOrders][0][field]': 'created_at',
        'searchCriteria[filter_groups][1][filters][0][field]': 'status',
        'searchCriteria[filter_groups][1][filters][0][value]':
          'pending_payment',
        'searchCriteria[filter_groups][1][filters][0][condition_type]': 'neq',
      };
    } else if (req.orderId) {
      params = {
        'searchCriteria[sortOrders][0][field]': 'created_at',
        'searchCriteria[filter_groups][1][filters][0][field]': 'status',
        'searchCriteria[filter_groups][1][filters][0][value]':
          'pending_payment',
        'searchCriteria[filter_groups][1][filters][0][condition_type]': 'neq',
      };
    } else {
      params = {
        // searchCriteria: '[]',
        'searchCriteria[filter_groups][1][filters][0][field]': 'status',
        'searchCriteria[filter_groups][1][filters][0][value]':
          'pending_payment',
        'searchCriteria[filter_groups][1][filters][0][condition_type]': 'neq',
      };
    }
    return params;
  }
  getOrdersListRes(
    res: any,
  ): {body: GetOrdersListResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = null;
    const utcToLocal = (timeString) => {
      return moment
        .utc(timeString)
        .local()
        .format(Util.Constants.DATE_TIME_FORMAT);
    };
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body.data.items.map((item) => ({
        items: item.items,
        totalAmount: item.grand_total,
        extensionAttributes: item.extension_attributes,
        createdAt: item.created_at,
        incrementId: item.increment_id,
        status: item.status,
        discountAmount: item.discount_amount,
        statusHistories: item.status_histories,
        subtotal: item.subtotal,
        id: item.entity_id,
      })),
    };
  }

  getOrderByIdReq(req: GetOrderByIdReqType): * {
    return {
      orderId: req.orderId,
    };
  }
  getOrderByIdRes(
    res: any,
  ): {body: GetOrderByIdResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const utcToLocal = (timeString) => {
      return moment
        .utc(timeString)
        .local()
        .format(Util.Constants.DATE_TIME_FORMAT);
    };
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
        items: body.data.items,
        totalAmount: body.data.grand_total,
        extensionAttributes: body.data.extension_attributes,
        createdAt: utcToLocal(body.data.created_at),
        incrementId: body.data.increment_id,
        status: body.data.status,
        discountAmount: body.data.discount_amount,
        statusHistories: body.data.status_histories,
        id: body.data.entity_id,
      },
    };
  }

  getProductInfoReq(req: GetProductInfoReqType): * {
    return {
      storeId: req.storeId,
      currencyCode: req.currencyCode,
      searchCriteria: '[]',
    };
  }
  getProductInfoRes(
    res: any,
  ): {body: GetProductInfoResType | null} & APIResponseType {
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
      body: {},
    };
  }

  getProductArrayReq(req: GetProductArrayReqType): * {
    let params = {
      'searchCriteria[filterGroups][0][filters][0][field]': req.searchBy,
      'searchCriteria[filterGroups][0][filters][0][value]': req.productIds,
      'searchCriteria[filterGroups][0][filters][0][condition_type]': 'in',
      'searchCriteria[pageSize]': req.pageSize ? req.pageSize : 200,
    };
    return params;
  }
  getProductArrayRes(
    res: any,
  ): {body: GetProductArrayResType | null} & APIResponseType {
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
      body: body.data.items.map((item) => ({
        productImage: item.media_gallery_entries[0]?.file,
        productName: item.name,
        price: item.price,
        id: item.id,
        sku: item.sku,
        customAttributes: item.custom_attributes,
      })),
    };
  }

  searchProductsReq(req: SearchProductsReqType): * {
    let params = {};
    if (req.productId) {
      params = {
        'searchCriteria[filterGroups][0][filters][0][field]': 'entity_id',
        'searchCriteria[filterGroups][0][filters][0][value]': req.productId,
      };
    }
    return params;
  }
  searchProductsRes(
    res: any,
  ): {body: SearchProductsResType | null} & APIResponseType {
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
      body: {},
    };
  }

  createCartReq(req) {
    return req;
  }

  createCartRes(res: any): {body: CreateCartResType | null} & APIResponseType {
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
        cartId: body.data,
      },
    };
  }

  getCartItemsReq(req) {
    return req;
  }

  getCartItemsRes(
    res: any,
  ): {body: GetCartItemsResType | null} & APIResponseType {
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
      body: body.data.map((x) => ({
        sku: x.sku,
        id: x.item_id,
        qty: x.qty,
        productType: x.product_type,
        name: x.name,
        price: x.price,
        quoteId: x.quote_id,
        branch: x.extension_attributes?.branch,
        productImage: x.extension_attributes?.image,
        // extensionAttributes: ,
      })),
    };
  }

  getCartReq(req) {
    return req;
  }

  getCartRes(res: any): {body: GetCartResType | null} & APIResponseType {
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
        itemsCount: body.data?.items_count,
        id: body.data?.id,
        branchId: body.data?.extension_attributes.branch_id,
        itemsQuantity: body.data?.items_qty || 0,
      },
    };
  }

  addCartItemReq(req) {
    return {
      cartItem: req.cartItem,
    };
  }

  addCartItemRes(
    res: any,
  ): {body: AddCartItemResType | null} & APIResponseType {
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
        grandTotal: body?.data?.grand_total,
        baseGrandTotal: body?.data?.base_grand_total,
        itemsQuantity: body?.data?.items_qty || 0,
      },
    };
  }

  updateCartItemReq(req) {
    return {
      cartItem: req.updatedItem,
    };
  }

  updateCartItemRes(
    res: any,
  ): {body: UpdateCartItemResType | null} & APIResponseType {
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
      body: {body},
    };
  }

  deleteItemsReq(req) {
    return {
      cartId: req.cartId,
    };
  }

  deleteItemsRes(
    res: any,
  ): {body: DeleteItemsResType | null} & APIResponseType {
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
      body: {body},
    };
  }

  getTotalsReq(req) {
    return req;
  }

  getTotalsRes(res: any): {body: GetTotalsResType | null} & APIResponseType {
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
        grandTotal: body.data.grand_total,
        subtotal: body.data.subtotal,
        discountAmount: body.data.discount_amount,
      },
    };
  }

  addNoteReq(req) {
    return req;
  }

  addNoteRes(res: any): {body: AddNoteResType | null} & APIResponseType {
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
      body: {body},
    };
  }

  applyPromoCodeReq(req) {
    return req;
  }

  applyPromoCodeRes(
    res: any,
  ): {body: ApplyPromoCodeResType | null} & APIResponseType {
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
      body: {body},
    };
  }

  getPromoCodeReq(req: any) {
    return req;
  }
  getPromoCodeRes(
    res: any,
  ): {body: GetPromoCodeResType | null} & APIResponseType {
    const body = res.body.data;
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

  deletePromoCodeReq(req) {
    return req;
  }

  deletePromoCodeRes(
    res: any,
  ): {body: DeletePromoCodeResType | null} & APIResponseType {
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
  postOrderReq(req) {
    return {
      paymentMethod: {
        method: 'urpay',
        extension_attributes: {
          customer_note: req.note,
          is_dining_in: req.isDiningIn,
        },
      },
    };
  }

  postOrderRes(res: any): {body: PostOrderResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;
    // const httpHeader = res.body.data.http_header;
    const httpHeaderToken = res.body.headers['x-otp-token'];
    const tokenSignature = res.body.headers['x-payload-signature'];

    const validate = null; //this.validate(header);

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
        // order_id: body?.data?.order_id,
        // OTPReference: body.data.otp_Reference,
        // OTPToken: httpHeader.otpToken,
        order_id: body?.data.order_id,
        OTPReference: body?.data.otp_reference,
        externalTransactionId: body?.data.external_transaction_id,
        OTPToken: httpHeaderToken,
        signature: tokenSignature,
      },
    };
  }

  executePaymentReq(req: ExecutePaymentReqType) {
    return {
      paymentData: {
        'otp-value': req['otp-value'],
        amount: {
          currency: 'SAR',
          value: req.amount,
        },
        externalTransactionId: req.externalTransactionId,
        walletNumber: req.walletNumber,
        otpReference: req.otpReference,
      },
    };
  }

  executePaymentRes(res: any) {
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

  getDisputeDetailsReq(req: GetDisputeDetailsReqType) {
    return {
      caseNumber: req.caseNumber,
      transactionNumber: req.transactionNumber,
      orderId: req.orderId,
    };
  }
  getDisputeDetailsRes(
    res: any,
  ): {body: GetDisputeDetailsResType | null} & APIResponseType {
    const body = res.body;
    const header = res?.body?.data?.header;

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
        caseTitle: body?.data?.body?.caseTitle,
        caseDate: body?.data?.body?.caseDate,
        caseDescription: body?.data?.body?.caseDescription,
        caseStatus: body?.data?.body?.caseStatus,
        classificationCode: body?.data?.body?.classificationCode,
        disputeNumber: body?.data?.body?.disputeNumber,
      },
    };
  }
  createDisputeReq(req: CreateDisputeReqType) {
    return {
      classificationCode: req.classificationCode,
      caseDescription: req.caseDescription,
      merchantId: req.merchantId,
      transactionNumber: req.transactionNumber,
      orderNumber: req.orderNumber,
      reasonforDispute: req.reasonforDispute,
      walletNumber: req.walletNumber,
      agentID: req.agentID,
      storeID: req.storeID,
      currentTotalNumberofOrders: req.currentTotalNumberofOrders,
      totalNumberofDispute: req.totalNumberofDispute,
      amountofQualityIssue: req.amountofQualityIssue,
      amountofMissingItems: req.amountofMissingItems,
      amountofWrongItems: req.amountofWrongItems,
      amountofLate: req.amountofLate,
      quantatyofLateItem: req.quantatyofLateItem,
      quantityofQualityIssues: req.quantityofQualityIssues,
      quantityofMissingItems: req.quantityofMissingItems,
      quantityofWrongItems: req.amountofWrongItems,
      problematicItem: req.problematicItem.map((item) => ({
        SKU: item.SKU,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      })),
    };
  }

  createDisputeRes(
    res: any,
  ): {body: CreateDisputeResType | null} & APIResponseType {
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
        caseNumber: body?.data?.body.caseNumber,
        transactionNumber: body?.data?.body.transactionNumber,
      },
    };
  }

  getOrderCountReq(req: GetOrderCountReqType) {
    return {
      id: req.id,
    };
  }
  getOrderCountRes(
    res: any,
  ): {body: GetOrderCountResType | null} & APIResponseType {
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
        customer_dispute_orders_count: body?.data.customer_dispute_orders_count,
        customer_orders_count: body?.data.customer_orders_count,
        merchant_id: body?.data.merchant_id,
        store_id: body?.data.store_id,
        terminal_id: body?.data.terminal_id,
      },
    };
  }

  addPromoCodeReq(req: addPromoCodeReqType) {
    return {
      couponCode: req.couponCode,
    };
  }
  addPromoCodeRes(
    res: any,
  ): {body: addPromoCodeResType | null} & APIResponseType {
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
      body: {},
    };
  }

  getCancelOrderRes(
    res: any,
  ): {body: cancelOrderResType | null} & APIResponseType {
    const body = res?.body;
    return {
      withError: false,
      body: {
        message: body?.data?.message,
        status: body?.data?.status,
      },
    };
  }
  getCancelReasonsRes(
    res: any,
  ): {body: cancelReasonResType | null} & APIResponseType {
    const reasons = res?.body?.data?.items?.map((item) => ({
      label: i18n.t(`foodPickup.cancelOrder.${item?.cancel_reason_key}`),
      value: item?.cancel_reason_key,
      showInput: item?.manual_input_required,
    }));

    return {
      withError: false,
      reasons,
    };
  }
  getCustomReasonStructure(reason) {
    return {
      cancel_reason: {
        cancel_reason_key: reason?.value,
        cancel_reason_text: reason?.otherReason || reason?.value,
      },
    };
  }
  getConfigReq(req: GetConfigReqType) {
    return {};
  }

  getConfigRes(res: any): {body: GetConfigResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = null; //this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    const order_status =
      body?.data?.configs.customer_arrive_valid_order_statuses.map((status) => {
        return status;
      });

    return {
      withError: false,
      body: {
        number_allowed_saved_cars:
          body?.data?.configs?.number_allowed_saved_cars,
        customer_arrive_minimum_distance:
          body?.data?.configs.customer_arrive_minimum_distance,
        customer_arrive_valid_order_statuses: order_status,
        customer_maximum_locations:
          body?.data?.configs?.customer_maximum_locations,
      },
    };
  }

  arrivingReq(req: arrivingReqType) {
    return {orderId: req.orderId};
  }

  arrivingRes(res: any): {body: arrivingResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = null; //this.validate(header);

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
  customerArrivedReq(req: customerArrivedReqType) {
    return {orderId: req.orderId};
  }

  customerArrivedRes(
    res: any,
  ): {body: customerArrivedResType | null} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = null; //this.validate(header);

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
  addCarReq(req: addCarReqType) {
    return {
      data: {
        brand_id: req.brand_id,
        color_id: req.color_id,
        is_default: req.is_default,
        nickname: req.nickname,
        number: req.number,
        type_id: req.type_id,
        brand: req.brand,
        color: req.color,
        type: req.type,
      },
    };
  }

  addCarRes(res: any): {body: addCarResType | null} & APIResponseType {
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
        brand_id: body?.data?.brand_id,
        color_id: body?.data?.color_id,
        is_default: body?.data?.is_default,
        nickname: body?.data?.nickname,
        number: body?.data?.number,
        type_id: body?.data?.type_id,
        entity_id: body?.data?.entity_id,
        type: body?.data?.type,
      },
    };
  }

  getCarListReq(req: getCarsListReqType) {
    return req;
  }

  getCarListRes(res: any): {body: getCarsListResType | null} & APIResponseType {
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
      body: body?.data?.items?.map((item) => ({
        brand_id: item.brand_id,
        color_id: item.color_id,
        is_default: item.is_default,
        nickname: item.nickname,
        number: item.number,
        type_id: item.type_id,
        entity_id: item.entity_id,
        brand: item.brand,
        color: item.color,
        type: item.type,
      })),
    };
  }
  deleteCarReq(req: deleteCarReqType) {
    return {entity_id: req.entity_id};
  }
  deleteCarRes(res: any): {body: deleteCarResType | null} & APIResponseType {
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
      body: {},
    };
  }
  addCarToCartReq(req: addCarToCartReqType) {
    return {
      car: {
        entity_id: req.entity_id,
        quote_id: req.quote_id,
      },
    };
  }
  addCarToCartRes(
    res: any,
  ): {body: addCarToCartResType | null} & APIResponseType {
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
        brand_id: body?.brand_id,
        color_id: body?.color_id,
        is_default: body?.is_default,
        nickname: body?.nickname,
        number: body?.number,
        type_id: body?.type_id,
      },
    };
  }
  getCarByIdReq(req: getCarByIdReqType) {
    return {
      entity_id: req.entity_id,
    };
  }
  getCarByIdRes(res: any): {body: getCarByIdResType | null} & APIResponseType {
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
        brand_id: body?.data?.brand_id,
        color_id: body?.data?.color_id,
        is_default: body?.data?.is_default,
        nickname: body?.data?.nickname,
        number: body?.data?.number,
        type_id: body?.data?.type_id,
        entity_id: body?.data?.entity_id,
        color: body?.data?.color,
        brand: body?.data?.brand,
        type: body?.data?.type,
      },
    };
  }
  updateCarReq(req: updateCarReqType) {
    return {
      data: {
        brand_id: req.brand_id,
        color_id: req.color_id,
        is_default: req.is_default,
        nickname: req.nickname,
        number: req.number,
        type_id: req.type_id,
        brand: req.brand,
        color: req.color,
        type: req.type,
      },
    };
  }
  updateCarRes(res: any): {body: updateCarResType | null} & APIResponseType {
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
        brand_id: body?.data?.brand_id,
        color_id: body?.data?.color_id,
        is_default: body?.data?.is_default,
        nickname: body?.data?.nickname,
        number: body?.data?.number,
        type_id: body?.data?.type_id,
        entity_id: body?.data?.entity_id,
        brand: body?.data?.brand,
        type: body?.data?.type,
        color: body?.data?.color,
      },
    };
  }

  getListLocationReq(req: GetListLocationReqType) {
    return {};
  }
  getListLocationRes(
    res: any,
  ): {body: GetListLocationResType | null} & APIResponseType {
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
      body: body.items.items.map((item) => ({
        address: item.address,
        address_details: item.address_details,
        entity_id: item.entity_id,
        latitude: item.latitude,
        location_name: item.location_name,
        longitude: item.longitude,
        order: item.order,
        totalCount: body.totalCount,
      })),
    };
  }

  addLocationReq(req: AddLocationReqType) {
    return {
      data: {
        address: req.address,
        address_details: req.address_details,
        latitude: req.latitude,
        location_name: req.location_name,
        longitude: req.longitude,
        order: req.order,
      },
    };
  }
  addLocationRes(
    res: any,
  ): {body: AddLocationResType | null} & APIResponseType {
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
        address: body.address,
        address_details: body.address_details,
        latitude: body.latitude,
        location_name: body.location_name,
        longitude: body.longitude,
        order: body.order,
        entity_id: body.entity_id,
      },
    };
  }

  getLocationReq(req: GetLocationsReqType) {
    return {searchCriteria: '[]'};
  }
  getLocationRes(
    res: any,
  ): {body: GetLocationsResType | null} & APIResponseType {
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
      body: body?.data?.items?.map((item) => ({
        address: item.address,
        address_details: item.address_details,
        latitude: item.latitude,
        location_name: item.location_name,
        longitude: item.longitude,
        order: item.order,
        entity_id: item.entity_id,
      })),
    };
  }

  deleteLocationReq(req: DeleteLocationReqType) {
    return {entity_id: req.entity_id};
  }
  deleteLocationRes(
    res: any,
  ): {body: DeleteLocationResType | null} & APIResponseType {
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
      body: {},
    };
  }
  updateLocationReq(req: UpdateLocationReqType) {
    return {
      data: {
        // entity_id: req.entity_id,
        address: req.address,
        address_details: req.address_details,
        latitude: req.latitude,
        location_name: req.location_name,
        longitude: req.longitude,
        order: req.order,
      },
    };
  }
  updateLocationRes(
    res: any,
  ): {body: UpdateLocationResType | null} & APIResponseType {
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
      body: body?.data?.items?.map((item) => ({
        address: item.address,
        address_details: item.address_details,
        latitude: item.latitude,
        location_name: item.location_name,
        longitude: item.longitude,
        order: item.order,
        entity_id: item.entity_id,
      })),
    };
  }
}
export default FoodPickupMapping;
