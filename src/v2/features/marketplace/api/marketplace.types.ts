import {type APIResponseType} from 'urpay/utils/types';
import {CartType} from 'src/v2/features/marketplace/util/types';
import {OrderItemType} from 'src/v2/features/marketplace/digital/components/OrderCard/types';
import {OrderStatusTypes} from 'src/v2/features/marketplace/components/OrderStatus/types';
export interface DMPSplitInterface {
  getMarketplaceToken(
    req: GetMarketplaceTokenReqType
  ): Promise<{body: GetMarketplaceTokenResType} & APIResponseType>;

  getDMPSplitCategories(req: GetCategoriesReqType): Promise<
    {
      body: GetMarketplaceCategoriesResType;
    } & APIResponseType
  >;

  getDMPSplitTopProducts(req: GetDMPSplitTopProductsReqType): Promise<
    {
      body: GetDMPSplitTopProductsResType;
    } & APIResponseType
  >;

  getDMPSplitWishlist(req: GetDMPSplitWishlistReqType): Promise<
    {
      body: GetDMPSplitWishlistResType;
    } & APIResponseType
  >;

  deleteDMPSplitWishlist(req: DeleteDMPSplitWishlistReqType): Promise<
    {
      body: DeleteDMPSplitWishlistResType;
    } & APIResponseType
  >;

  loadCreateDMPSplitCart(req: LoadCreateDMPSplitCartReqType): Promise<
    {
      body: LoadCreateDMPSplitCartResType;
    } & APIResponseType
  >;

  updateRemoveDMPSplitCart(req: UpdateRemoveDMPSplitCartReqType): Promise<
    {
      body: UpdateRemoveDMPSplitCartResType;
    } & APIResponseType
  >;

  getDMPOrderHistory(req: GetDMPOrderHistoryReqType): Promise<
    {
      body: GetDMPOrderHistoryResType;
    } & APIResponseType
  >;

  getDMPOrderHistoryDetail(req: GetDMPOrderHistoryDetailReqType): Promise<
    {
      body: GetDMPOrderHistoryDetailResType;
    } & APIResponseType
  >;

  postCartReorder(req: PostCartReorderReqType): Promise<
    {
      body: PostCartReorderResType;
    } & APIResponseType
  >;

  getDMPInquiry(req: GetDMPInquiryReqType): Promise<
    {
      body: GetDMPInquiryResType;
    } & APIResponseType
  >;
  applyPromoCode(req: ApplyPromoCodeReqType): Promise<
    {
      body: ApplyPromoCodeResType;
    } & APIResponseType
  >;
  validateMemberMobile(req: ValidateMemberMobileReqType): Promise<
    {
      body: ValidateMemberMobileResType;
    } & APIResponseType
  >;

  initiatePayment(req: InitiatePaymentReqType): Promise<
    {
      body: InitiatePaymentResType;
    } & APIResponseType
  >;

  mpGetDefaultDeliveryAddress(req: MPGetDefaultDeliveryAddressReqType): Promise<
    {
      body: {hasDefaultDeliveryAddress: boolean};
    } & APIResponseType
  >;

  dmpCheckEligibilityForEGift(req: CheckEligibilityForEGiftReqType): Promise<
    {
      body: CheckEligibilityForEGiftResType;
    } & APIResponseType
  >;

  getGiftUserDetailsByMobile(req: GetGiftUserDetailsByMobileReqType): Promise<
    {
      body: GetGiftUserDetailsByMobileResType;
    } & APIResponseType
  >;

  createDeliveryAddress(
    req: CreateDeliveryAddressReqType
  ): Promise<{body: DeliveryAddressResType | null} & APIResponseType>;
  getDeliveryAddressList(
    req: GetDeliveryAddressListReqType
  ): Promise<
    {body: DeliveryAddressResType | null} & MarketplaceAPIResponseType
  >;
}

export type GetMarketplaceTokenReqType = {
  purpose: string;
};

export type GetMarketplaceTokenResType = {
  token: string;
  customer_id: number;
  has_unopened_gifts: boolean;
};
export type GetCategoriesReqType = {
  pageSize: number;
  productSourceType?: ProductSourceType;
  'searchCriteria[currentPage]'?: number;
  'searchCriteria[pageSize]'?: number;
  'searchCriteria[filter_groups][0][filters][0][field]'?: string;
  'searchCriteria[filter_groups][0][filters][0][value]'?: string;
  'searchCriteria[filter_groups][0][filters][0][condition_type]'?: string;
  'searchCriteria[sortOrders][0][field]'?: string;
  'searchCriteria[sortOrders][0][direction]'?: string;
};

export type GetAttributeOptions = {
  attributeCode: AttributeOptionCode;
  categoriesIds: string;
  pageSize?: number;
  currentPage?: number;
};

export enum AttributeOptionCode {
  Brand = 'brand',
  Color = 'color',
  Size = 'size',
}

export type GetMarketplaceCategoriesResType = MarketplaceCategory[];

export type GetAttributeOptionsResType = {
  items: ProductAttributeOptionItem[];
  total_count: number;
};

export type GetDMPSplitTopProductsReqType = {
  pageSize: number;
  currentPage: number;
  'searchCriteria[requestName]': string;
  'searchCriteria[pageSize]': number;
  'searchCriteria[filter_groups][0][filters][0][field]': string;
  'searchCriteria[filter_groups][0][filters][0][value]': string;
  'searchCriteria[filter_groups][0][filters][0][condition_type]': string;
  'searchCriteria[filter_groups][1][filters][0][field]': string;
  'searchCriteria[filter_groups][1][filters][0][value]': string;
  'searchCriteria[filter_groups][1][filters][0][condition_type]': string;
  'searchCriteria[sortOrders][0][field]'?: string;
  'searchCriteria[sortOrders][0][direction]'?: string;
};

export type DMPProductExtensionAttributes = {
  website_ids: number[];
  category_links: {
    position: number;
    category_id: string;
  }[];
  product_qty: string;
  salable_qty: string;
  merchant_id: string;
  merchant_store_name: string;
  product_categories: string[];
  merchant_logo: string;
  merchant_store_id: string;
  notify_stock_qty: Object;
  voucher_qty: string;
  child_sku?: string | null;
  child_entity_id?: number | null;
  cashback_value?: number | null | undefined;
  cashback_type?: CashBackType | null | undefined;
  discount_rate?: string | null | undefined;
  is_in_stock?: boolean;
  configurable_product_options?: ConfigurableProductOption[];
  configurable_product_children?: string;
};

export type RAW_MarketplaceProduct = {
  id: number;
  sku: string;
  name?: string;
  attribute_set_id?: number;
  price?: number;
  status?: number;
  visibility?: number;
  type_id?: MarketplaceProductType;
  created_at?: string;
  updated_at?: string;
  extension_attributes?: (DMPProductExtensionAttributes | null)[] | null;
  product_links?: {
    sku: string;
    link_type: string;
    linked_product_sku: string;
    linked_product_type: string;
    position: number;
    extension_attributes: (DMPProductExtensionAttributes | null)[] | null;
  }[];
  options?: any[];
  media_gallery_entries?: ProductMediaGalleryEntry[];
  tier_prices?: any[];
  custom_attributes?: DMPProductCustomAttribute[];
  vendor_country?: string;
  is_in_stock?: boolean;
};

export type GetDMPSplitTopProductsResType = {
  items: (RAW_MarketplaceProduct | null)[] | null;
  aggregations: {
    buckets: [];
    bucket_names: [];
  };
  search_criteria?: DMPSearchCriteria | null;
  total_count: number;
};
export type GetDMPSplitWishlistReqType = {
  pageSize: number;
  currentPage: number;
  'searchCriteria[currentPage]'?: string;
  'searchCriteria[pageSize]'?: number;
  'searchCriteria[filter_groups][0][filters][0][field]'?: string;
  'searchCriteria[filter_groups][0][filters][0][value]'?: string;
  'searchCriteria[filter_groups][0][filters][0][condition_type]'?: string;
  'searchCriteria[sortOrders][0][field]'?: string;
  'searchCriteria[sortOrders][0][direction]'?: string;
};
export type GetDMPSplitWishlistResType = {
  image: string;
  item_id: number;
  merchant_id: string;
  merchant_name: string;
  name: string;
  option_data: string;
  price: string;
  sku: string;
  special_price: string;
};
export type AddDMPSplitWishlistReqType = {
  sku: string;
};
export type AddDMPSplitWishlistResType = {
  item_id: number;
  wishlist_id: number;
};
export type DeleteDMPSplitWishlistReqType = {
  itemId: number;
};
export type DeleteDMPSplitWishlistResType = {
  message: string;
};
export type GetProductsListReqType = {
  search?: ProductListSearchParams;
  sellerId?: string;
};

export type GetDMPOrdersListReqType = {
  pageSize?: number;
  currentPage?: number;
  status?: ('complete' | 'canceled' | 'refunded')[];
  isNotIn?: boolean;
};

export type SortOrder = 'DESC' | 'ASC';
export type ProductListSearchParams = {
  name?: string;
  sku?: string;
  categoryId?: string;
  brandId?: string;
  sortOrder?: SortOrder;
  bestSeller?: boolean;
  minPrice?: number;
  maxPrice?: number;
  relativeProduct?: {
    fieldName: string;
    value: number;
    merchantId: string;
  };
  productType?: MarketplaceProductType | MarketplaceProductType[];
  sortBy?: ProductListSortBy;
  pageSize?: number;
  currentPage?: number;
  skuNotIn?: string;
  bestSellerRankFrom?: string;
  isPhysicalProduct?: boolean;
};

export enum ProductListSortBy {
  Price = 'price',
  BestSeller = 'bestSeller',
  NewArrivals = 'newArrivals',
}

export enum MarketplaceProductType {
  Configurable = 'configurable',
  Virtual = 'virtual',
  Simple = 'simple',
}

export enum ProductSourceType {
  Digital = 'virtual',
  Physical = 'physical',
}

export enum CashBackType {
  FIXED_AMOUNT = 1,
  PERCENTAGE = 2,
}
export enum MarketplaceCategoryNames {
  OFFERS = 'offers',
}
export type MarketplaceCustomAttribute = {
  attribute_code:
    | 'image'
    | 'display_mode'
    | 'is_anchor'
    | 'path'
    | 'page_layout'
    | 'children'
    | 'children_count'
    | 'custom_use_parent_settings'
    | 'custom_apply_to_products'
    | 'url_key'
    | 'url_path'
    | 'commission_for_admin'
    | 'channel'
    | 'display_status'
    | 'cashback'
    | 'is_virtual';
  value: string;
};

export type MarketplaceCategoryProps = {
  id: string;
  name?: string;
  custom_attributes?: MarketplaceCustomAttribute;
};
export type DigitalProductPlaceholder = {
  placeholder: boolean;
  transparent?: boolean;
};

export type DMPSearchCriteria = {
  request_name: string;
  filter_groups: [
    {
      filters: [
        {
          field: string;
          value: string;
          condition_type: string;
        },
      ];
    },
  ];
  sort_orders: [
    {
      field: string;
      direction: string;
    },
  ];
  current_page: number;
  page_size: number;
};

export type GetDMPSplitProductsListResType = {
  products: {
    items: (RAW_MarketplaceProduct | null)[] | null;
    search_criteria?: DMPSearchCriteria | null;
    total_count: number;
  };
};
/*
 * quote_id: is the cartid
 * */
export type LoadCreateDMPSplitCartReqType = {
  purpose: string;
};
export type LoadCreateDMPSplitCartResType = {
  quote_id: number;
};
export type AddDMPSplitCartReqType = {
  item_id?: number;
  qty: number;
  quote_id: number | undefined;
  sku: string;
  isGiftCart?: boolean;
};

export type GetDMPSplitCartDetailsReqType = {
  isGiftCart: boolean;
  cartType: CartType;
};

export type UpdateRemoveDMPSplitCartReqType = {
  itemId: number;
  purpose: string;
  isGiftCart: boolean;
};
export type UpdateRemoveDMPSplitCartResType = {
  body: boolean;
};
export type UpdateItemInCartReqType = {
  item_id?: number;
  qty: number;
  cartId: string;
  sku: string;
};
export type UpdateItemInCartResType = {
  item_id: number;
  name: string;
  price: number;
  product_type: MarketplaceProductType;
  qty: number;
  quote_id: number;
  sku: string;
  extension_attributes: DMPCartProductExtensionAttributes;
};
export type GetDMPSplitCartTotalReqType = {};
export type DMPCartTotalResponse = {
  base_currency_code: string;
  base_discount_amount: number;
  base_grand_total: number;
  base_shipping_amount: number;
  base_shipping_discount_amount: number;
  base_shipping_incl_tax: number;
  base_shipping_tax_amount: number;
  base_subtotal: number;
  base_subtotal_incl_tax: number;
  base_subtotal_with_discount: number;
  base_tax_amount: number;
  coupon_code: string;
  discount_amount: number;
  extension_attributes: {totals: TotalSegment[]};
  grand_total: number;
  items: [
    {
      base_discount_amount: number;
      base_price: number;
      base_price_incl_tax: number;
      base_row_total: number;
      base_row_total_incl_tax: number;
      base_tax_amount: number;
      discount_amount: number;
      discount_percent: number;
      item_id: number;
      name: string;
      options: [string];
      price: number;
      price_incl_tax: number;
      qty: number;
      row_total: number;
      row_total_incl_tax: number;
      row_total_with_discount: number;
      tax_amount: number;
      tax_percent: number;
      weee_tax_applied: string;
      weee_tax_applied_amount: number;
    },
  ];
  items_qty: number;
  quote_currency_code: string;
  shipping_amount: number;
  shipping_discount_amount: number;
  shipping_incl_tax: number;
  shipping_tax_amount: number;
  subtotal: number;
  subtotal_incl_tax: number;
  subtotal_with_discount: number;
  tax_amount: number;
  total_segments: TotalSegment[];
  weee_tax_applied_amount: number;
};

export type TotalSegment = {
  area: string;
  code: string;
  extension_attributes: string;
  title: string;
  value: number;
};
export type GetProductDetailReqType = {
  sku: string;
  useParent?: boolean;
};
export type GetProductDetailResType = MarketplaceProductFullDetails;
export type getStoreFrontsReqType = {
  code: number;
};

/*========Order History==========*/
export type GetDMPOrderHistoryReqType = {
  pageSize: number;
  currentPage: number;
  isNotIn: boolean;
  status?: ('complete' | 'canceled' | 'refunded')[];
};
export type GetDMPOrderHistoryResType = {
  body: {
    items?: Array<DigitalOrderHistory>;
    search_criteria?: DMPSearchCriteria;
    total_count: number;
  };
};
export type GetDMPOrderHistoryDetailReqType = {
  incrementId: number;
};
export type GetDMPOrderHistoryDetailResType = {
  body: any;
};
export type InitiatePaymentReqType = {
  sourceConusmerWalletNumber: string;
  mobileNumber: string;
  is_gift: boolean;
  gift_data: {
    occasion_code: string;
    occasion_description: string;
    banner_code: string;
    phone_number: string;
    wallet_party_id: string;
    gift_message: string;
  };
  delivered_address?: {
    latitude: string;
    longitude: string;
  };
};

export type MPGetDefaultDeliveryAddressReqType = {
  walletNumber: string;
};

export type ExecutePaymentReqType = {
  externalTransactionId: string;
  mobileNumber: string;
  otp: string;
  otpReference: string;
  sourceConusmerWalletNumber?: string;
  delivered_address?: {
    latitude: string;
    longitude: string;
  };
};
export type PostCartReorderReqType = {
  order_id: number;
  clear_cart: boolean;
};
export type PostCartReorderResType = {
  body: {
    unavailable_items: [
      {
        name: string;
      },
    ];
    insufficient_quantity: [
      {
        name: string;
        available_qty: number;
        sku: string;
      },
    ];
    quote_id: number;
  };
};
export type DMPCancelOrderReqType = {
  orderId: string;
};
export type InitiatePaymentResType = {
  body: any;
};
export type ExecutePaymentResType = {
  body: any;
};
export type DMPCancelOrderResType = {
  body: any;
};
export type GetDMPInquiryReqType = {
  status: 'applicable' | 'expired' | 'active';
  buy_now: CartType;
  used: boolean;
  pageSize: number;
  currentPage: number;
};
export type GetDMPInquiryResType = {
  body: {
    records: Array<GetDMPInquiryResItemType>;
    total_records: number;
  };
};
export type GetDMPInquiryResItemType = {
  code: string;
  current_number_of_use: number;
  expiration_date: string;
  is_max_usage_reached: boolean;
  label: string;
  total_number_of_use: number;
};
export type ApplyPromoCodeReqType = {
  couponCde: string;
};
export type ApplyPromoCodeResType = {
  body: {
    is_replaced: boolean;
    result: boolean;
    warning_message: string;
  };
};
export type RemovePromoCodeReqType = {};
export type RemovePromoCodeResType = {
  body: any;
};

export type DMPProductCustomAttribute = {
  attribute_code: string;
  value: Array<ProductCustomAttributeValue> | string;
};

export type MarketplaceProduct = {
  name: string;
  sku: string;
  type_id: MarketplaceProductType;
  price: number;
  image: string | null;
  imageUrl: string | null;
  customAttributes: DMPProductCustomAttribute[];
  specialPrice: number | null;
  category?: {
    name: string;
    id: string;
  };
  extension_attributes: DMPProductExtensionAttributes | null;
  media_gallery_entries: ProductMediaGalleryEntry[];
  discount_rate?: string | null | undefined;
  cashback_value?: number | null | undefined;
  cashback_type?: CashBackType | null | undefined;
};

export type SearchItem = {
  id: number;
  created_at: string;
  updated_at: string;
  family: ProductCustomAttributeValue;
  thumbnail: string;
  bestseller_rank: number;
  latest_child_created_at: string;
  child_sku: string;
  child_entity_id: string;
  image: string;
  media_gallery_entries: ProductMediaGalleryEntry[];
  type_id: MarketplaceProductType;
  is_virtual_product: number;
  name: string;
  sku: string;
  price: number;
  categories: DigitalProductCategory[];
  special_price?: number;
  special_from_date?: string;
  special_to_date?: string;
  vendor_country?: string;
  discount_rate?: string | null | undefined;
  cashback_value?: number | null | undefined;
  cashback_type?: CashBackType | null | undefined;
  is_in_stock?: boolean;
};

export type MarketplaceProductFullDetails = MarketplaceProduct & {
  id: number;
  status: number;
  visibility: number;
  extension_attributes: DMPProductExtensionAttributes | null;
  product_links: any[];
  options: any[];
  media_gallery_entries: ProductMediaGalleryEntry[];
  tier_prices: any[];
  custom_attributes: DMPProductCustomAttribute[];
};

type DigitalOrderPaymentType = {
  method: string;
};

export type DigitalProductOrderItem = {
  name: string;
  product_id: number;
  product_type: string;
  qty_ordered: number;
  price: number;
  original_price: number;
  sku: string;
  store_id: number;
  product_image: string;
  category_id: number[] | null;
  shipment_status: Pick<OrderStatusTypes, 'shipmentStatuses'>;
};

export type DigitalOrderHistory = OrderStatusTypes & {
  order_id: number;
  base_currency_code: string;
  base_discount_amount: number;
  base_grand_total: number;
  created_at: string;
  discount_amount: number;
  grand_total: number;
  increment_id: string;
  order_currency_code: string;
  state: string;
  store_currency_code: string;
  store_id: number;
  total_item_count: number;
  total_qty_ordered: number;
  items: Array<DigitalProductOrderItem> | OrderItemType[];
  payment: DigitalOrderPaymentType;
  is_gift: boolean;
};

export enum DigitalProductCustomAttribute {
  SpecialFromDate = 'special_from_date',
  SpecialToDate = 'special_to_date',
  SpecialPrice = 'special_price',
  Family = 'family',
  Image = 'image',
  Description = 'description',
  Categories = 'categories',
  VendorCountry = 'vendor_country',
  ProductCategories = 'product_categories',
  ExternalProductId = 'external_product_id',
}

export type ProductMediaGalleryEntry = {
  id: number;
  media_type: string;
  label: string | null | undefined;
  position: number;
  disabled: boolean;
  types: Array<MediaGalleryEntryRole>;
  file: string;
};

export enum MediaGalleryEntryRole {
  Image = 'image', // largest image used in product details with price
  Auxiliary = 'auxiliary', // landscape rectangle image with price used in listing normal product i.e virtual
  GalleryImage = 'gallery_image', // landscape rectangle image without price used in listing family product i.e configurable
  Thumbnail = 'thumbnail', // second smallest image, square with rounded corner i.e checkout, order details
  Small = 'small_image', //smallest size rounded 100% image i.e in order success
  Miniature = 'miniature',
  SwatchImage = 'swatch_image',
  DescriptionImage = 'description_image', // used in description in slider
}

export type ProductCustomAttributeValue = {
  title: string;
  label: string;
  code: string;
  visible_on_storefront?: string;
};

export type getStoreFrontsResType = (DigitalStoreFront | null)[] | null;

export type DigitalStoreFront = {
  label: string | null | undefined;
  code: string | null | undefined;
  swatch_url: string | null | undefined;
  products: ((RAW_MarketplaceProduct & {index?: number}) | null)[] | null;
  product_ids: (number | null)[] | null;
};

export type DigitalStoreFrontProduct = {
  id: number;
  sku: string;
  name: string;
  price: string;
  categories: DigitalProductCategory[];
  type_id: string;
  created_at: string;
  updated_at: string;
  media_gallery_entries: ProductMediaGalleryEntry[];
  vendor_country: string;
  family: ProductCustomAttributeValue;
  image: string;
  special_price?: string;
  special_from_date?: string;
  special_to_date?: string;
  bestseller_rank?: string;
  is_in_stock?: boolean;
};

export type MarketplaceAPIResponseType = Omit<APIResponseType, 'body'>;

export type DMPWishlistItem = {
  image: string;
  item_id: number;
  merchant_id: string | null;
  merchant_name: string | null;
  name: string;
  option_data: string | null;
  price: string;
  sku: string;
  special_price: string | null;
  special_from_date: string | null;
  special_to_date: string | null;
  categories: DigitalProductCategory[] | null;
  media_gallery_entries: ProductMediaGalleryEntry[];
  vendor_country?: ProductCustomAttributeValue;
  is_in_stock?: boolean;
};

export type DMPWishlistItemWithSortNumber = DMPWishlistItem & {
  sort_number: number;
};

export type DMPOrderHistoryProduct = {
  product_id: number;
  sku?: string;
  media_gallery_entries: ProductMediaGalleryEntry[];
  categories: DigitalProductCategory[];
  name: string | null | undefined;
  price: number;
  is_wishlist_item: boolean;
  vendor_country?: ProductCustomAttributeValue;
  discount_rate?: string | null | undefined;
  cashback_value?: number | null | undefined;
  cashback_type?: CashBackType | null | undefined;
  is_in_stock?: boolean;
  type_id?: MarketplaceProductType;
};

export type DMPOrderHistoryProductsResponse = {
  items: DMPOrderHistoryProduct[] | null;
  search_criteria?: DMPSearchCriteria | null;
  total_count: number;
};
/* e-gift apis */
export type ValidateMemberMobileReqType = {
  mobileNumber: string;
  walletNumber?: string;
};
export type ValidateMemberMobileResType = {
  consumer: {
    displayNameAr: string;
    displayNameEn: string;
    logo: string | null;
  };
};
export type CheckEligibilityForEGiftReqType = {
  mobileNumber: string;
};
export type CheckEligibilityForEGiftResType = {
  body: any;
};
export type GiftHistoryReqType = {
  currentPage: number;
  pageSize: number;
  isSender: boolean;
};
export type GiftHistoryResType = {
  items: DMPGiftHistoryItem[];
} & DMPPaginatedResponse;
export type GiftDetailsReqType = {
  order_id: number;
  isSender: boolean;
};

export type GiftDetailsResType = {
  body: GiftDetailsResBodyType;
};
export type GiftDetailsResBodyType = {
  order_id: string;
  created_at: string;
  gift_message: string;
  occasion_code: string;
  occasion_description: string;
  banner_code: string;
  sender_name: string;
  items: GiftDetailsResBodyItemsType[];
};
export type GiftDetailsResBodyItemsType = {
  name: string;
  sku: string;
  item_id: number;
  seller_name: string;
  ordered_quantity: number;
  refund_qty: number;
  vouchers_items: [
    {
      voucher_code: string;
      serial_number: string;
      expiry: string;
      has_image: boolean;
      voucher_code_extra: string | null;
    },
  ];
  media_gallery_entries: ProductMediaGalleryEntry[];
};
export type GetGiftUserDetailsByMobileReqType = {
  mobileNumber: string;
};
export type GetGiftUserDetailsByMobileResType = {
  mobile: string;
  nameAr: string;
  nameEn: string;
  partyId: string;
  walletId: string;
  showName: string;
  profilePicture?: string;
};
export type GiftOpenedReqType = {
  order_id: number;
};
export type GiftOpenedResType = {
  body: any;
};

export type DMPPaginatedResponse = {
  search_criteria?: DMPSearchCriteria | null;
  total_count?: number;
};

export type DMPGiftHistoryItem = {
  order_id: string;
  receiver_name: string;
  sender_name: string;
  occasion_code: string;
  occasion_description: string;
  is_opened: number;
  created_at: string;
  is_expired: boolean;
};

export type DMPLandscapeProductType = {
  id: number;
  qty: number;
  name: string;
  price: number;
  sku?: string;
  original_price?: string | void | null;
  image_url: string;
  category?: string;
};

export type DigitalCartProduct = {
  item_id: number;
  sku: string;
  qty: number;
  name: string;
  price: number;
  product_type: MarketplaceProductType;
  quote_id: string;
  extension_attributes: DMPCartProductExtensionAttributes;
};

export type DigitalUnavailableProduct = {
  name: string;
  unavailable: true;
  image_url?: string;
};

export type DMPCartProductExtensionAttributes = {
  product_name: string;
  image_url: string;
  merchant_id: string;
  merchant_store_name: string;
  stock_qty: string;
  max_qty_sale: string;
  price_incl_tax?: string | null;
  original_price?: string | null;
  original_discount_amount?: string | null;
  salable_qty: string;
  voucher_qty: string;
  media_gallery_entries: ProductMediaGalleryEntry[];
  category_ids?: string[];
  product_categories?: string[];
  categories?: DigitalProductCategory[];
};

export type DMPCartResponse = {
  id: number;
  created_at: string;
  updated_at: string;
  is_active: boolean;
  is_virtual: boolean;
  items: DigitalCartProduct[] | null;
  items_count: number;
  items_qty: number;
  customer: DMPCustomer;
  billing_address: DMPBillingAddress | null;
  orig_order_id: number;
  currency: DMPCartCurrency;
  customer_is_guest: boolean;
  customer_note_notify: boolean;
  customer_tax_class_id: number;
  store_id: number;
  extension_attributes: {
    totals: DMPCartTotals[];
    has_error: boolean;
  };
};

export type DMPCustomer = {
  id: number;
  group_id: number;
  created_at: string;
  updated_at: string;
  created_in: string;
  email: string;
  firstname: string;
  lastname: string;
  store_id: number;
  website_id: number;
  addresses: string[] | null;
  disable_auto_group_change: number;
  extension_attributes: {
    is_subscribed: boolean;
  };
  custom_attributes: {attribute_code: string; value: string}[];
};

export type DMPBillingAddress = {
  id: number;
  region: string | null;
  region_id: string | null;
  region_code: string | null;
  country_id: string | null;
  street: string[] | null;
  telephone: string | null;
  postcode: string | null;
  city: string | null;
  firstname: string | null;
  lastname: string | null;
  customer_id: number;
  email: string;
  same_as_billing: number;
  save_in_address_book: number;
};

export type DMPCartCurrency = {
  global_currency_code: string;
  base_currency_code: string;
  store_currency_code: string;
  quote_currency_code: string;
  store_to_base_rate: number;
  store_to_quote_rate: number;
  base_to_global_rate: number;
  base_to_quote_rate: number;
};

export type DMPCartTotals = {
  code: 'grand_total' | 'tax' | 'subTotal';
  title: string;
  value: string | number;
};

export const ERROR_CODE_CART_TOTAL_ZERO = 'E230605';
export const ERROR_CODE_CART_EMPTY = 'E230201';

export type MarketplaceCategory = {
  available_sort_by: [string];
  children: string;
  created_at: string;
  custom_attributes: DMPProductCustomAttribute[] | null;
  id: number;
  include_in_menu: boolean;
  is_active: boolean;
  level: number;
  name: string;
  parent_id: number;
  path: string;
  position: number;
  updated_at: string;
};

export type ProductAttributeOptionItem = {
  attribute_code: AttributeOptionCode;
  option_id: number;
  option_label: string;
  option_icon_url: string;
  option_type: 'swatch_visual';
  value_type: 'color' | 'image';
};

export type DigitalProductCategory = {
  name: string;
  id: number;
};

export type GetProductListConfig = {
  keyword?: string;
  categoryId?: string;
  mainCategoryId?: string;
  skuNotIn?: string;
  pageSize?: number;
  filterOn?: ProductListSortBy;
  productType?: MarketplaceProductType | MarketplaceProductType[];
  bestSellerRankFrom?: string;
  sortOrder?: 'DESC' | 'ASC';
  amountFilter?: {min?: number; max?: number};
  isPhysicalProduct?: boolean;
  minPrice?: number;
  brandId?: string;
};

export type ProductNotificationStatusInquiryReqType = {
  sku: string;
};

export type ProductNotificationStatusInquiryResType = Promise<
  {
    body: {status: number};
  } & APIResponseType
>;

export type ProductNotifyMeReqType = {
  sku: string;
};

export type ProductNotifyMeResType = Promise<APIResponseType>;

export type ConfigurableProductOption = {
  id: number;
  attribute_id: string;
  label: 'Color' | string;
  position: number;
  values: ConfigurableProductOptionValue[] | null;
  product_id: number;
};

export type ConfigurableProductOptionValue = {
  value_index: string;
  label: string;
  product_super_attribute_id: string;
  default_label: string;
  store_label: string;
  use_default_value: boolean;
};

export type ConfigurableProductChild = {
  name: string;
  options: Record<string, string>;
  salable_qty: number;
  low_stock_date: string | string;
  price: string;
  image_src: string[];
  special_price: string;
  special_from_date: string | null;
  special_to_date: string | null;
};

export type DeliveryAddressBaseType = {
  additionalDetails?: string;
  additionalNumber?: string;
  addressAr?: string;
  addressEn?: string;
  buildingNo?: string;
  buildingType?: string;
  cityAr?: string;
  cityEn?: string;
  districtAr?: string;
  districtEn?: string;
  isDefault: boolean;
  latitude: string;
  locationName: string;
  longitude: string;
  postalCode?: string;
  region?: string;
  streetNameAr?: string;
  streetNameEn?: string;
  townCountry?: string;
  unitNumber?: string;
  unitType?: string;
  walletNumber: string;
};

export type CreateDeliveryAddressReqType = DeliveryAddressBaseType;
export type UpdateDeliveryAddressReqType = DeliveryAddressBaseType & {
  id: string;
};

export type DeliveryAddressResType = {
  header: {
    requestId: string;
    status: {
      code: string;
      description?: string;
    };
  };
  body?: {
    hasDefaultDeliveryAddress: boolean;
    items?: DeliveryAddressItemType[];
    customerDeliveryAddresses?: DeliveryAddressItemType[];
  };
};

export type GetDeliveryAddressListReqType = {
  limit: number;
  offset: number;
  walletNumber: string;
};

export type DeliveryAddressItemType = {
  id: string;
  name: string;
  address: string;
  latitude: string;
  longitude: string;
  isDefault: boolean;
  locationName: string;
};

export type DeleteDeliveryAddressReqType = {
  id: string;
  walletNumber: string;
};

export type ReturnType = {
  walletNumber: string;
  orderId: string;
  merchants: Array<{
    partner: string;
    latitude?: string;
    longitude?: string;
    items: Array<{
      itemId: string;
      name: string;
      sku: string;
      type: string;
      quantity: number;
      originalPrice: number;
      discountAmount: number;
      discountPrice: number;
      rowTotal: number;
      subTotal: number;
      itemStatus: string;
      sellerName: string;
      imageUrl?: string;
      mediaGalleryEntries: string;
      shipmentDeliveryDate?: string;
    }>;
  }>;
};

export type ReturnEligibilityResponseType = {
  merchants: Array<{
    partner: string;
    items: Array<{
      itemId: string;
      merchantItemStatus: string;
    }>;
  }>;
  orderId: string;
};

export type ReturnRequestResponseType = {
  status: string;
};
