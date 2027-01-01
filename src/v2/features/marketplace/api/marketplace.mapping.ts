
import type {
  APIResponseStructureType,
  APIResponseType,
} from 'urpay/utils/types';
import AppContext from 'urpay/utils/AppContext';
import {
  ProductListSortBy,
  DigitalProductCustomAttribute,
  ProductSourceType,
} from './marketplace.types';

import type {
  AddDMPSplitCartReqType,
  AddDMPSplitWishlistReqType,
  AddDMPSplitWishlistResType,
  DMPCancelOrderReqType,
  DMPCancelOrderResType,
  ExecutePaymentReqType,
  ExecutePaymentResType,
  InitiatePaymentReqType,
  InitiatePaymentResType,
  DeleteDMPSplitWishlistReqType,
  DeleteDMPSplitWishlistResType,
  GetDMPOrderHistoryDetailReqType,
  GetDMPOrderHistoryDetailResType,
  GetDMPOrderHistoryReqType,
  GetDMPOrderHistoryResType,
  GetDMPSplitCartDetailsReqType,
  GetDMPSplitCartTotalReqType,
  DMPCartTotalResponse,
  GetCategoriesReqType,
  GetMarketplaceCategoriesResType,
  GetProductDetailReqType,
  GetProductDetailResType,
  GetProductsListReqType,
  GetDMPOrdersListReqType,
  GetMarketplaceTokenReqType,
  GetMarketplaceTokenResType,
  GetDMPSplitTopProductsReqType,
  GetDMPSplitTopProductsResType,
  GetDMPSplitWishlistReqType,
  GetDMPSplitWishlistResType,
  LoadCreateDMPSplitCartReqType,
  LoadCreateDMPSplitCartResType,
  UpdateItemInCartReqType,
  UpdateItemInCartResType,
  UpdateRemoveDMPSplitCartReqType,
  UpdateRemoveDMPSplitCartResType,
  getStoreFrontsReqType,
  getStoreFrontsResType,
  PostCartReorderResType,
  RemovePromoCodeReqType,
  RemovePromoCodeResType,
  MarketplaceProduct,
  MarketplaceAPIResponseType,
  DMPOrderHistoryProductsResponse,
  ApplyPromoCodeReqType,
  ApplyPromoCodeResType,
  GetDMPInquiryReqType,
  GetDMPInquiryResType,
  PostCartReorderReqType,
  CheckEligibilityForEGiftReqType,
  CheckEligibilityForEGiftResType,
  GiftHistoryReqType,
  GiftHistoryResType,
  GiftDetailsReqType,
  GiftDetailsResType,
  GetGiftUserDetailsByMobileResType,
  GiftOpenedReqType,
  GiftOpenedResType,
  GetGiftUserDetailsByMobileReqType,
  ValidateMemberMobileReqType,
  DMPCartResponse,
  MPGetDefaultDeliveryAddressReqType,
  GetAttributeOptions,
  CreateDeliveryAddressReqType,
  UpdateDeliveryAddressReqType,
  DeliveryAddressResType,
  GetDeliveryAddressListReqType,
  ReturnType,
  ReturnRequestResponseType,
} from './marketplace.types';

import {
  getDigitalProductAttribute,
  getProductImageFromMedia,
  getProductImageFullPath,
} from 'src/v2/features/marketplace/digital/util';
import {CartType} from 'src/v2/features/marketplace/util/types';

class MarketplaceMapping {
  validate: (res: APIResponseStructureType) => void;
  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getMarketplaceTokenReq(req: GetMarketplaceTokenReqType) {
    return {
      purpose: req.purpose,
    };
  }

  getMarketplaceTokenRes(
    res: any
  ): {body: GetMarketplaceTokenResType | null} & APIResponseType {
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
    AppContext.setDMPAuthorization(body.token);
    return {
      withError: false,
      body: {
        token: body.token,
        customer_id: body.customer_id,
        has_unopened_gifts: body.has_unopened_gifts,
      },
    };
  }

  getDMPSplitCategoriesReq(req: GetCategoriesReqType) {
    return req;
  }

  getDMPSplitCategoriesRes(res: any): {
    body: GetMarketplaceCategoriesResType | null;
  } & MarketplaceAPIResponseType {
    const body = res.body.items;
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

  getDMPSplitTopProductsReq(req: GetDMPSplitTopProductsReqType) {
    return req;
  }

  getDMPSplitTopProductsRes(
    res: any
  ): {body: GetDMPSplitTopProductsResType | null} & APIResponseType {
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

  getDMPSplitWishlistReq(req: GetDMPSplitWishlistReqType) {
    return req;
  }

  getDMPSplitWishlistRes(
    res: any
  ): {items: GetDMPSplitWishlistResType[]} & MarketplaceAPIResponseType {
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
      ...body,
    };
  }

  addDMPSplitWishlistReq(req: AddDMPSplitWishlistReqType) {
    return {
      sku: req.sku,
    };
  }

  addDMPSplitWishlistRes(
    res: any
  ): {body: AddDMPSplitWishlistResType} & MarketplaceAPIResponseType {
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

  deleteDMPSplitWishlistReq(req: DeleteDMPSplitWishlistReqType) {
    return req;
  }

  deleteDMPSplitWishlistRes(
    res: any
  ): {body: DeleteDMPSplitWishlistResType | null} & APIResponseType {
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

  getDMPOrdersListReq(req: GetDMPOrdersListReqType) {
    const {pageSize, currentPage, status, isNotIn} = req;
    let filter_groups: {
      field: string;
      condition_type?: string;
      value: any;
    }[] = [];
    if (Array.isArray(status) && status.length > 0) {
      filter_groups.push({
        field: 'status',
        condition_type: isNotIn ? 'nin' : 'in',
        value: status.join(','),
      });
    }

    const sortOrders = [
      {
        field: 'created_at',
        direction: 'DESC',
      },
    ];

    const searchCriteria = {
      pageSize: pageSize ?? 20,
      currentPage: currentPage ?? 1,
      filterGroups: [
        {
          filters: filter_groups,
        },
      ],
      ...{
        sortOrders,
      },
    };

    return this.#flattenObject({searchCriteria});
  }

  getCategoriesRequest(req: GetCategoriesReqType) {
    const filter_groups: {
      field: string;
      condition_type?: string;
      value: any;
    }[] = [];

    if (req) {
      if (req.productSourceType) {
        filter_groups.push({
          field: 'is_virtual',
          condition_type: 'eq',
          value: req.productSourceType === ProductSourceType.Digital ? 1 : 0,
        });
      }

      // filter_groups.push({
      //   field: 'level',
      //   condition_type: 'gteq',
      //   value: 2,
      // });

      filter_groups.push({
        field: 'is_active',
        condition_type: 'eq',
        value: 1,
      });
    }
    const sortOrders = [
      {
        field: 'name',
        direction: 'asc',
      },
    ];

    const searchCriteria = {
      pageSize: req.pageSize ?? 5,
      currentPage: 1,
      filterGroups: [
        {
          filters: filter_groups,
        },
      ],
      sortOrders,
    };
    const result = this.#flattenObjectWithIncrementalFilterGroups({
      searchCriteria,
    });
    return result;
  }

  #flattenObjectWithIncrementalFilterGroups = (obj: any) => {
    if (obj?.searchCriteria?.filterGroups) {
      const {filterGroups} = obj?.searchCriteria ?? {};
      //empty object is needed to start counting groups from 1 instead of 0
      const filter_groups = [{}, ...(filterGroups?.[0]?.filters ?? [])];
      obj.searchCriteria.filterGroups = filter_groups.map((group) => ({
        filters: [group],
      }));
    }
    const result = this.#flattenObject(obj);
    return result;
  };

  getAttributeOptionsRequest(req: GetAttributeOptions) {
    const filter_groups: {
      field: string;
      condition_type?: string;
      value: any;
    }[] = [];

    if (req) {
      filter_groups.push({
        field: 'category_ids',
        condition_type: 'in',
        value: req.categoriesIds,
      });
    }
    const sortOrders = [
      {
        field: 'option_id',
        direction: 'desc',
      },
    ];

    const searchCriteria = {
      pageSize: req.pageSize ?? 50,
      currentPage: 1,
      filterGroups: [
        {
          filters: filter_groups,
        },
      ],
      sortOrders,
    };

    return this.#flattenObject({searchCriteria});
  }

  getProductsListRequest(req: GetProductsListReqType) {
    const {search} = req ?? {};
    let filter_groups: {
      field: string;
      condition_type?: string;
      value: any;
    }[] = [];
    if (search) {
      if (search.name) {
        filter_groups.push({
          field: 'search_term',
          condition_type: 'like',
          value: search.name,
        });
      }
      if (search.sku) {
        filter_groups.push({
          field: 'sku',
          value: search.sku,
        });
      }
      if (search.categoryId) {
        filter_groups.push({
          field: 'category_ids',
          condition_type: 'in',
          value: search.categoryId,
        });
      }
      if (search.brandId) {
        filter_groups.push({
          field: 'brand',
          value: search.brandId,
        });
      }
      if (search.skuNotIn) {
        filter_groups.push({
          field: 'sku',
          condition_type: 'nin',
          value: search.skuNotIn,
        });
      }
      if (search.relativeProduct) {
        filter_groups.push({
          field: search.relativeProduct?.fieldName,
          condition_type: 'eq',
          value: search.relativeProduct?.value,
        });

        filter_groups.push({
          field: 'seller_id',
          condition_type: 'eq',
          value: search.relativeProduct?.merchantId,
        });
      }

      if (search.bestSeller) {
        filter_groups.push({
          field: 'bestseller',
          condition_type: 'eq',
          value: '1',
        });
      }
      if (search.bestSellerRankFrom) {
        filter_groups.push({
          field: 'bestseller_rank.from',
          value: search.bestSellerRankFrom,
        });
      }
      if (search.minPrice) {
        filter_groups.push({
          field: 'price.from',
          value: search.minPrice,
        });
      }
      if (search.maxPrice) {
        filter_groups.push({
          field: 'price.to',
          value: search.maxPrice,
        });
      }

      if (search.productType) {
        filter_groups.push({
          field: 'product_type_id',
          condition_type: 'in',
          value: Array.isArray(search.productType)
            ? search.productType.join(',')
            : (search.productType ?? 'virtual'),
        });
      }
    }
    filter_groups.push({
      field: 'status',
      condition_type: 'eq',
      value: '1',
    });

    if (typeof search?.isPhysicalProduct === 'boolean') {
      filter_groups.push({
        field: 'is_virtual_product',
        condition_type: 'eq',
        value: search?.isPhysicalProduct ? '0' : '1',
      });
    }

    const sortOrders = [
      {
        field: this.mapSortByToElasticType(search?.sortBy ?? 'price'),
        direction: search?.sortOrder ?? 'DESC',
      },
    ];

    const searchCriteria = {
      requestName: search?.name
        ? 'quick_search_container'
        : 'advanced_search_container',
      pageSize: search?.pageSize ?? 20,
      currentPage: search?.currentPage ?? 1,
      filterGroups: [
        {
          filters: filter_groups,
        },
      ],
      sortOrders,
    };

    return this.#flattenObject({searchCriteria});
  }

  #flattenObject = (obj: any, parentKey: string = '', result: any = {}) => {
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const newKey = parentKey ? `${parentKey}[${key}]` : key;
        if (typeof obj[key] === 'object') {
          this.#flattenObject(obj[key], newKey, result);
        } else {
          result[newKey] = obj[key];
        }
      }
    }
    return result;
  };

  mapSortByToElasticType: (sortBy: any) => string = (sortBy: any) => {
    switch (sortBy) {
      case ProductListSortBy.BestSeller:
        return 'bestseller_rank';
      case ProductListSortBy.NewArrivals:
        return 'latest_child_created_at';
      case ProductListSortBy.Price:
      default:
        return 'price';
    }
  };

  getProductDetailRes(
    res: any
  ): {body: GetProductDetailResType | null} | APIResponseType {
    const body: GetProductDetailResType = res.body;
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
        ...body,
        imageUrl: getProductImageFromMedia(body),
        customAttributes: body.custom_attributes
          ? body.custom_attributes
          : undefined,
        specialPrice: getDigitalProductAttribute(
          body,
          DigitalProductCustomAttribute.SpecialPrice
        ),
      },
    };
  }

  loadCreateDMPSplitCartReq(req: LoadCreateDMPSplitCartReqType) {
    return {
      purpose: req.purpose,
    };
  }

  loadCreateDMPSplitCartRes(
    res: any
  ): {body: LoadCreateDMPSplitCartResType | null} & APIResponseType {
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
      body: {quote_id: body.quote_id},
    };
  }

  addDMPSplitCartReq(req: AddDMPSplitCartReqType) {
    return {
      cartItem: {
        quote_id: req.cartId,
        sku: req.sku,
        qty: req.qty,
        item_id: req.item_id,
      },
    };
  }

  addDMPSplitCartRes(
    res: any
  ): {body: UpdateItemInCartResType | null} & MarketplaceAPIResponseType {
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

  getDMPSplitCartDetailsReq(req: GetDMPSplitCartDetailsReqType) {
    let reqBody = {...(req.isGiftCart ? {gift_cart: 1} : null)};

    if (req.cartType === CartType.BuyNow) {
      reqBody = {...reqBody, buy_now: 1};
    }
    return reqBody;
  }

  getDMPSplitCartDetailsRes(
    res: any
  ): {body: DMPCartResponse | null} & MarketplaceAPIResponseType {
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

  updateRemoveDMPSplitCartReq(req: UpdateRemoveDMPSplitCartReqType) {
    return {
      purpose: req?.purpose,
    };
  }

  updateRemoveDMPSplitCartRes(
    res: any
  ): {body: UpdateRemoveDMPSplitCartResType | null} & APIResponseType {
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

  updateItemInCartDMPSplitReq(req: UpdateItemInCartReqType) {
    return {
      cartItem: {
        quote_id: req.cartId,
        sku: req.sku,
        qty: req.qty,
        item_id: req.item_id,
      },
    };
  }

  updateItemInCartDMPSplitRes(
    res: any
  ): {body: UpdateItemInCartResType | null} & MarketplaceAPIResponseType {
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

  getDMPSplitCartTotalReq(req: GetDMPSplitCartTotalReqType) {
    return req;
  }

  getDMPSplitCartTotalRes(
    res: any
  ): {body: DMPCartTotalResponse | null} & MarketplaceAPIResponseType {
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

  postCartReorderReq(req: PostCartReorderReqType) {
    return {
      order_id: req.order_id,
      clear_cart: req.clear_cart,
    };
  }

  postCartReorderRes(
    res: any
  ): {body: PostCartReorderResType | null} & APIResponseType {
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

  getStoreFrontsReq(req: getStoreFrontsReqType) {
    return {};
  }

  getStoreFrontsRes(
    res: any
  ): {body: getStoreFrontsResType | null} & MarketplaceAPIResponseType {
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
      body: body.items?.filter((item) => Boolean(item.code)),
    };
  }

  /*=====Order History=====*/
  getDMPOrderHistoryReq(req: GetDMPOrderHistoryReqType) {
    return {};
  }

  getDMPOrderHistoryRes(
    res: any
  ): {body: GetDMPOrderHistoryResType | null} & APIResponseType {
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

  getDMPOrderHistoryDetailReq(req: GetDMPOrderHistoryDetailReqType) {
    return {};
  }

  getDMPOrderHistoryDetailRes(
    res: any
  ): {body: GetDMPOrderHistoryDetailResType | null} & APIResponseType {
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

  getDMPOrderHistoryProductsRes(res: any): {
    body: DMPOrderHistoryProductsResponse | null;
  } & MarketplaceAPIResponseType {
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

  initiatePaymentReq(req: InitiatePaymentReqType) {
    return req;
  }

  initiatePaymentRes(
    res: any
  ): {body: InitiatePaymentResType | null} & APIResponseType {
    const body = res.body;
    const header = res.http_header;
    const httpHeaderToken = header?.otpToken;
    const tokenSignature = header?.moneygramSignature;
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
      body: {...body, OTPToken: httpHeaderToken, signature: tokenSignature},
    };
  }

  executePaymentReq(req: ExecutePaymentReqType) {
    return req;
  }
  dmpCancelOrderReq(req: DMPCancelOrderReqType) {
    return req;
  }

  executePaymentRes(
    res: any
  ): {body: ExecutePaymentResType | null} & APIResponseType {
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

  dmpCancelOrderRes(
    res: any
  ): {body: DMPCancelOrderResType | null} & APIResponseType {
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

  getDMPInquiryReq(req: GetDMPInquiryReqType) {
    return {
      status: req.status,
      buy_now: req.buy_now,
      used: req.used,
      'searchCriteria[pageSize]': req.pageSize,
      'searchCriteria[currentPage]': req.currentPage,
    };
  }
  getDMPInquiryRes(
    res: any
  ): {body: GetDMPInquiryResType | null} & APIResponseType {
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
  applyCouponCodeReq(req: ApplyPromoCodeReqType) {
    return req;
  }
  applyCouponCodeRes(
    res: any
  ): {body: ApplyPromoCodeResType | null} & APIResponseType {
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
  removeCouponCodeReq(req: RemovePromoCodeReqType) {
    return req;
  }
  removeCouponCodeRes(
    res: any
  ): {body: RemovePromoCodeResType | null} & APIResponseType {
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

  ValidateMemberMobileReq(req: ValidateMemberMobileReqType) {
    return {
      mobileNumber: req.mobileNumber,
      walletNumber: req.walletNumber,
    };
  }
  ValidateMemberMobileRes(
    res: any
  ): {body: ValidateMemberMobileReqType | null} & APIResponseType {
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

  checkEligibilityForEGiftReq(req: CheckEligibilityForEGiftReqType) {
    return req;
  }

  checkEligibilityForEGiftRes(
    res: any
  ): {body: CheckEligibilityForEGiftResType | null} & APIResponseType {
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
  giftHistoryReq(req: GiftHistoryReqType) {
    const requestFilters = {
      'searchCriteria[currentPage]': req.currentPage,
      'searchCriteria[pageSize]': req.pageSize,
      isSender: req.isSender,
    };
    return requestFilters;
  }
  giftHistoryRes(
    res: any
  ): {body: GiftHistoryResType | null} & MarketplaceAPIResponseType {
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
  giftDetailsReq(req: GiftDetailsReqType) {
    return req;
  }
  giftDetailsRes(
    res: any
  ): {body: GiftDetailsResType | null} & APIResponseType {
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

  getGiftUserDetailsByMobileReq(req: GetGiftUserDetailsByMobileReqType) {
    return req;
  }
  getGiftUserDetailsByMobileRes(
    res: any
  ): {body: GetGiftUserDetailsByMobileResType | null} & APIResponseType {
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

  giftOpenedReq(req: GiftOpenedReqType) {
    return req;
  }
  giftOpenedRes(res: any): {body: GiftOpenedResType | null} & APIResponseType {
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

  generateRes<T>(res: T) {
    const {body, header} = res ?? {};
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

  mpGetDefaultDeliveryAddress(req: MPGetDefaultDeliveryAddressReqType) {
    return req;
  }

  createDeliveryAddressReq(req: CreateDeliveryAddressReqType) {
    return {
      ...req,
    };
  }

  updateDeliveryAddressReq(req: UpdateDeliveryAddressReqType) {
    return {
      id: req.id,
      ...this.createDeliveryAddressReq(req),
    };
  }

  deliveryAddressRes(
    res: any
  ): {body: DeliveryAddressResType | null} & APIResponseType {
    const {body, header} = res ?? {};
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

  getDeliveryAddressListReq(req: GetDeliveryAddressListReqType) {
    return {
      limit: req.limit,
      offset: req.offset,
      walletNumber: req.walletNumber,
    };
  }

  getDeliveryAddressListRes(
    res: any
  ): {body: DeliveryAddressResType | null} & MarketplaceAPIResponseType {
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

    const transformedItems =
      body.items?.map((item) => ({
        id: item.id,
        name: item.locationName,
        address: item.addressEn || item.addressAr || '',
        latitude: item.latitude,
        longitude: item.longitude,
        isDefault: item.isDefault,
      })) || [];

    return {
      withError: false,
      body: {
        ...body,
        items: transformedItems,
      },
    };
  }

  deleteDeliveryAddressReq(req: DeleteDeliveryAddressReqType) {
    return {
      id: req.id,
      walletNumber: req.walletNumber,
    };
  }

  deleteDeliveryAddressRes(
    res: any
  ): {body: DeliveryAddressResType | null} & MarketplaceAPIResponseType {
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

  checkReturnEligibilityReq(req: ReturnType) {
    return {
      itemsReturnEligible: req,
    };
  }

  checkReturnEligibilityRes(res: any): {
    body: ReturnEligibilityResponseType | null;
  } & MarketplaceAPIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    const dmpReturnEligibilityToken =
      res?.http_header?.dmpReturnEligibilityToken;

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
        dmpReturnEligibilityToken: dmpReturnEligibilityToken,
      };
    }
    return {
      withError: false,
      body: body,
      dmpReturnEligibilityToken: dmpReturnEligibilityToken,
    };
  }

  submitReturnRequestReq(req: ReturnRequestType) {
    return {
      itemsReturn: req,
    };
  }

  submitReturnRequestRes(res: any): {
    body: ReturnRequestResponseType | null;
  } & MarketplaceAPIResponseType {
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
}

export default MarketplaceMapping;
