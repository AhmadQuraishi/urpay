// @flow

import type {APIResponseType} from '../util/types';

export interface FoodPickupInterface {
  getBranchesList(
    req: GetBranchesListReqType
  ): Promise<{body: GetBranchesListResType} & APIResponseType>;

  getCategoriesList(
    req: GetCategoriesListReqType
  ): Promise<{body: GetCategoriesListResType} & APIResponseType>;

  getMerchantList(
    req: GetMerchantListReqType
  ): Promise<{body: GetMerchantListResType} & APIResponseType>;

  getMenuList(
    req: GetMenuListReqType
  ): Promise<{body: GetMenuListResType} & APIResponseType>;

  getRestaurantsList(
    req: GetRestaurantsListReqType
  ): Promise<{body: GetRestaurantsListResType} & APIResponseType>;

  getOrdersList(
    req: GetOrdersListReqType
  ): Promise<{body: GetOrdersListResType} & APIResponseType>;

  getOrderById(
    req: GetOrderByIdReqType
  ): Promise<{body: GetOrderByIdResType} & APIResponseType>;

  getProductInfo(
    req: GetProductInfoReqType
  ): Promise<{body: GetProductInfoResType} & APIResponseType>;

  getProductArray(
    req: GetProductArrayReqType
  ): Promise<{body: GetProductArrayResType} & APIResponseType>;

  searchProducts(
    req: SearchProductsReqType
  ): Promise<{body: SearchProductsResType} & APIResponseType>;

  createCart(
    req: CreateCartReqType
  ): Promise<{body: CreateCartResType} & APIResponseType>;

  getCartItems(
    req: GetCartItemsReqType
  ): Promise<{body: GetCartItemsResType} & APIResponseType>;

  getCart(
    req: GetCartReqType
  ): Promise<{body: GetCartResType} & APIResponseType>;

  addCartItem(
    req: AddCartItemReqType
  ): Promise<{body: AddCartItemResType} & APIResponseType>;

  updateCartItem(
    req: UpdateCartItemReqType
  ): Promise<{body: UpdateCartItemResType} & APIResponseType>;

  deleteItems(
    req: DeleteItemsReqType
  ): Promise<{body: DeleteItemsResType} & APIResponseType>;

  getTotals(
    req: GetTotalsReqType
  ): Promise<{body: GetTotalsResType} & APIResponseType>;

  addNote(
    req: AddNoteReqType
  ): Promise<{body: AddNoteResType} & APIResponseType>;

  applyPromoCode(
    req: ApplyPromoCodeReqType
  ): Promise<{body: ApplyPromoCodeResType} & APIResponseType>;

  getPromoCode(
    req: GetPromoCodeReqType
  ): Promise<{body: GetPromoCodeResType} & APIResponseType>;

  deletePromoCode(
    req: DeletePromoCodeReqType
  ): Promise<{body: DeletePromoCodeResType} & APIResponseType>;

  postOrder(
    req: PostOrderReqType
  ): Promise<{body: PostOrderResType} & APIResponseType>;

  getBranchesListByMerchantId(
    req: GetBranchesListByMerchantIDReqType
  ): Promise<{body: GetBranchesListByMerchantIDResType} & APIResponseType>;

  executePayment(
    req: ExecutePaymentReqType
  ): Promise<{body: ExecutePaymentResType} & APIResponseType>;

  getDisputeDetails(
    req: GetDisputeDetailsReqType
  ): Promise<{body: GetDisputeDetailsResType} & APIResponseType>;

  createDispute(
    req: CreateDisputeReqType
  ): Promise<{body: CreateDisputeResType} & APIResponseType>;

  getOrderCount(
    req: GetOrderCountReqType
  ): Promise<{body: GetOrderCountResType} & APIResponseType>;

  addPromoCode(
    req: addPromoCodeReqType
  ): Promise<{body: addPromoCodeResType} & APIResponseType>;

  cancelOrder(
    req: CancelOrderReqType
  ): Promise<{body: cancelOrderResType} & APIResponseType>;

  cancelOrderReasons(
    req: any
  ): Promise<{body: cancelReasonResType} & APIResponseType>;

  submitCancelOrderReason(
    req: any
  ): Promise<{body: cancelReasonResType} & APIResponseType>;
  getConfig(
    req: GetConfigReqType
  ): Promise<{body: GetConfigResType} & APIResponseType>;
  isArriving(
    req: arrivingReqType
  ): Promise<{body: arrivingResType} & APIResponseType>;
  customerArrived(
    req: customerArrivedReqType
  ): Promise<{body: customerArrivedResType} & APIResponseType>;
  addCar(req: addCarReqType): Promise<{body: addCarResType} & APIResponseType>;
  getCarsList(
    req: getCarsListReqType
  ): Promise<{body: getCarsListResType} & APIResponseType>;
  deleteCar(
    req: deleteCarReqType
  ): Promise<{body: deleteCarResType} & APIResponseType>;
  addCarToCart(
    req: addCarToCartReqType
  ): Promise<{body: addCarToCartResType} & APIResponseType>;
  getCarById(
    req: getCarByIdReqType
  ): Promise<{body: getCarByIdResType} & APIResponseType>;
  updateCar(
    req: updateCarReqType
  ): Promise<{body: updateCarResType} & APIResponseType>;

  getLocationList(
    req: GetListLocationReqType
  ): Promise<{body: GetListLocationResType} & APIResponseType>;
  addLocation(
    req: AddLocationReqType
  ): Promise<{body: AddLocationResType} & APIResponseType>;
  getLocations(
    req: GetLocationsReqType
  ): Promise<{body: GetLocationsResType} & APIResponseType>;
  deleteLocation(
    req: DeleteLocationReqType
  ): Promise<{body: DeleteLocationResType} & APIResponseType>;
  updateLocation(
    req: UpdateLocationReqType
  ): Promise<{body: UpdateLocationResType} & APIResponseType>;
}

export type GetBranchesListReqType = {
  //pageSize: number,
  'searchCriteria[pageSize]': number,
  'searchCriteria[currentPage]': number,
  q: string,
  'searchCriteria[filter_groups][0][filters][0][field]': string, //'category_id',
  'searchCriteria[filter_groups][0][filters][0][value]': string, //req.categoryId,
};
export type GetBranchesListResType = {
  branchId: string,
  branchName: string,
  merchantId: string,
  merchantName: string,
  locationX: string,
  locationY: string,
  logoUrl: string,
  backgroundUrl: string,
  category: string,
  branchBuildingNo: string,
  branchRegionName: string,
  branchCity: string,
  branchStreet: string,
  description: string,
  openTime: string,
  closeTime: string,
  distance: string,
  status: boolean,
  brandName: string,
  preparationTime: string,
};

export type GetCategoriesListReqType = {};
export type GetCategoriesListResType = {
  CategoryId: string,
  CategoryName: string,
  CategoryImage: string,
};

export type GetMerchantListReqType = {};
export type GetMerchantListResType = {
  merchantId: string,
  merchantName: string,
  logoUrl: string,
  backgroundUrl: string,
  category: string,
  address: string,
  description: string,
};

export type GetBranchesListByMerchantIDReqType = {
  merchantId: string,
};
export type GetBranchesListByMerchantIDResType = {
  branchId: string,
  branchName: string,
  merchantId: string,
  merchantName: string,
  locationX: string,
  locationY: string,
  logoUrl: string,
  backgroundUrl: string,
  category: string,
  branchBuildingNo: string,
  branchRegionName: string,
  branchCity: string,
  branchStreet: string,
  description: string,
  openTime: string,
  closeTime: string,
  distance: string,
  status: boolean,
  brandName: string,
  preparationTime: string,
};

export type GetMenuListReqType = {
  merchantId: string,
  branchId: string,
};
export type GetMenuListResType = {
  MenuTitle: string,
  MenuProductIds: any,
};

export type GetRestaurantsListReqType = {
  categoryId: string,
  name: string,
};
export type GetRestaurantsListResType = {
  merchantName: string,
  logoUrl: string,
  branchBuildingNo: string,
  branchStreet: string,
  branchRegionName: string,
  branchCity: string,
  backgroundUrl: string,
  description: string,
  openTime: string,
  closeTime: string,
  branchId: string,
};

export type GetOrdersListReqType = {
  ascendingSort: boolean,
  orderId: string,
};
export type GetOrdersListResType = {
  storeName: string,
  totalAmount: string,
  createdAt: string,
  price: string,
  status: string,
  discountAmount: string,
  itemName: string,
  quantity: string,
  // branchData: {},
};

export type GetOrderByIdReqType = {
  orderId: string,
};
export type GetOrderByIdResType = {
  storeName: string,
  totalAmount: string,
  createdAt: string,
  price: string,
  status: string,
  discountAmount: string,
  itemName: string,
  quantity: string,
};

export type GetProductInfoReqType = {
  storeId: string,
  currencyCode: string,
};
export type GetProductInfoResType = {};

export type GetProductArrayReqType = {
  productIds: any,
  searchBy: string,
  pageSize: number,
};
export type GetProductArrayResType = {
  productImage: string,
  productName: string,
  price: string,
};

export type SearchProductsReqType = {
  productId: number,
};
export type SearchProductsResType = {};

export type CreateCartReqType = {};
export type CreateCartResType = {
  items_count: string,
  id: number,
};

export type GetCartItemsReqType = {};
export type GetCartItemsResType = {
  sku: string,
  item_id: number,
  qty: number,
  name: string,
  price: number,
  productType: string,
  branch: {},
  image: string,
}[];

export type GetCartReqType = {};
export type GetCartResType = {
  itemsCount: any,
  id: string,
  itemsQuantity: number,
};

export type AddCartItemReqType = {
  cartItem: any,
};
export type AddCartItemResType = {
  grandTotal: number,
  baseGrandTotal: number,
  itemsQuantity: number,
};

export type UpdateCartItemReqType = {
  updatedItem: any,
};
export type UpdateCartItemResType = {};

export type DeleteItemsReqType = {
  cartId: any,
};
export type DeleteItemsResType = {};

export type GetTotalsReqType = {};
export type GetTotalsResType = {
  grand_total: string,
  discount_amount: string,
}[];

export type AddNoteReqType = {};
export type AddNoteResType = {};

export type GetPromoCodeReqType = {};
export type GetPromoCodeResType = {
  coupon_code: string,
};

export type ApplyPromoCodeReqType = {
  couponCode: string,
};
export type ApplyPromoCodeResType = {};

export type DeletePromoCodeReqType = {};
export type DeletePromoCodeResType = {};

export type PostOrderReqType = {
  note: string,
  isDiningIn: any,
};
export type PostOrderResType = {
  order_id: number,
  OTPReference: string,
  externalTransactionId: string,
  OTPToken: string,
  signature: string,
};

export type ExecutePaymentReqType = {
  'otp-value': string,
  amount: string,
  externalTransactionId: string,
  walletNumber: string,
  otpReference: string,
  signature: string,
  orderId: number,
};

export type ExecutePaymentResType = {};

export type GetDisputeDetailsReqType = {
  caseNumber?: string,
  orderId: string,
  transactionNumber?: string,
};

export type GetDisputeDetailsResType = {
  classificationCode: string,
  caseTitle: string,
  caseDate: string,
  caseDescription: string,
  caseStatus: string,
  disputeNumber: string,
};
export type CreateDisputeReqType = {
  classificationCode: string,
  caseDescription: string,
  merchantId: string,
  transactionNumber: string,
  orderNumber: string,
  reasonforDispute: string,
  walletNumber: string,
  agentID: string,
  storeID: string,
  currentTotalNumberofOrders: string,
  totalNumberofDispute: string,
  amountofQualityIssue: string,
  amountofMissingItems: string,
  amountofWrongItems: string,
  amountofLate: string,
  quantatyofLateItem: string,
  quantityofQualityIssues: string,
  quantityofMissingItems: string,
  quantityofWrongItems: string,
  problematicItem: [
    {
      SKU: string,
      quantity: string,
      unitPrice: string,
    },
  ],
};

export type CreateDisputeResType = {
  caseNumber: string,
  transactionNumber: string,
};

export type GetOrderCountReqType = {
  id: number,
};

export type GetOrderCountResType = {
  customer_dispute_orders_count: number,
  customer_orders_count: number,
  merchant_id: number,
  store_id: number,
  terminal_id: number,
};

export type addPromoCodeReqType = {couponCode: string};

export type addPromoCodeResType = {};

export type cancelOrderResType = {
  message: string,
  status: string,
};

export type CancelOrderReqType = number;

export type cancelReasonResType = {};
export type GetConfigReqType = {};

export type GetConfigResType = {
  customer_arrive_minimum_distance: number,
  customer_arrive_valid_order_statuses: any,
  number_allowed_saved_cars: number,
};

export type arrivingReqType = {orderId: string};

export type arrivingResType = {};

export type customerArrivedReqType = {orderId: string};

export type customerArrivedResType = {};

export type addCarReqType = {
  brand_id: string,
  color_id: string,
  is_default: number,
  nickname: string,
  number: string,
  type_id: string,
  brand: string,
  color: string,
  type: string,
};
export type addCarResType = {
  brand_id: string,
  color_id: string,
  is_default: number,
  nickname: string,
  number: string,
  type_id: string,
  entity_id: number,
  type: string,
};

export type getCarsListReqType = {};
export type getCarsListResType = {
  brand_id: string,
  color_id: string,
  is_default: number,
  nickname: string,
  number: string,
  type_id: string,
  entity_id: number,
  brand: string,
  color: string,
  type: string,
};

export type deleteCarReqType = {
  entity_id: string,
};

export type deleteCarResType = {};

export type addCarToCartReqType = {
  entity_id: number,
  quote_id: number,
};

export type addCarToCartResType = {
  brand_id: string,
  color_id: string,
  is_default: number,
  nickname: string,
  number: string,
  type_id: string,
  entity_id: number,
};

export type getCarByIdReqType = {
  entity_id: number,
};

export type getCarByIdResType = {
  brand_id: string,
  color_id: string,
  is_default: number,
  nickname: string,
  number: string,
  type_id?: string,
  entity_id: number,
  color: string,
  brand: string,
  type?: string,
};

export type updateCarReqType = {
  entity_id: numer,
  brand_id: string,
  color_id: string,
  is_default: number,
  nickname: string,
  number: string,
  type_id: string,
  brand: string,
  type: string,
  color: string,
};

export type updateCarResType = {
  brand_id: string,
  color_id: string,
  is_default: number,
  nickname: string,
  number: string,
  type_id: string,
  brand: string,
  type: string,
  color: string,
  entity_id: number,
};

export type GetListLocationReqType = {};

export type GetListLocationResType = {
  address: string,
  address_details: string,
  entity_id: number,
  latitude: string,
  location_name: string,
  longitude: string,
  order: number,
  total_count: number,
};

export type AddLocationReqType = {
  address: string,
  address_details: string,
  latitude: string,
  location_name: string,
  longitude: string,
  order?: number,
};

export type AddLocationResType = {
  entity_id: number,
  address: string,
  address_details: string,
  latitude: string,
  location_name: string,
  longitude: string,
  order: number,
};

export type GetLocationsReqType = {};

export type GetLocationsResType = {
  address: string,
  address_details: string,
  entity_id: number,
  latitude: string,
  location_name: string,
  longitude: string,
  order: number,
};

export type DeleteLocationReqType = {entity_id: number};
export type DeleteLocationResType = {};

export type UpdateLocationReqType = {
  entity_id: number,
  address: string,
  address_details: string,
  latitude: string,
  location_name: string,
  longitude: string,
  order?: number,
};
export type UpdateLocationResType = {
  address: string,
  address_details: string,
  entity_id: number,
  latitude: string,
  location_name: string,
  longitude: string,
  order: number,
};
