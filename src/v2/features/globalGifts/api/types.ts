export type GiftsendaCountry = {
  id: number;
  name: string;
  iso_a2: string;
};

export type GiftsendaGetCountriesResType = {
  data: GiftsendaCountry[];
};

export type GiftsendaCategory = {
  id: number;
  name: string;
};

type GiftsendaGiftOfferingBase = {
  id: number;
  name: string;
  description: string;
  price: number;
  shipping: number;
};

// List items use camelCase `contentList`; product details uses snake_case `content_list`.
export type GiftsendaGiftOffering = GiftsendaGiftOfferingBase & {
  image: string;
  contentList?: string | null;
};

export type GiftsendaPaginationLinks = {
  first?: string;
  last?: string;
  prev?: string | null;
  next?: string | null;
};

export type GiftsendaPaginationMeta = {
  currentPage: number;
  from: number;
  lastPage: number;
  path: string;
  perPage: number;
  to: number;
  total: number;
};

export type GiftsendaGetCategoriesReqType = {
  country_id?: number;
};

export type GiftsendaGetCategoriesResType = {
  data: GiftsendaCategory[];
};

export type GiftsendaGetProductReqType = {
  countryId: number;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  search?: string;
};

export type GiftsendaGetProductResType = {
  count: number;
  products: GiftsendaGiftOffering[];
  links?: GiftsendaPaginationLinks;
  meta: GiftsendaPaginationMeta;
};

export type GiftsendaGiftOfferingDetails = GiftsendaGiftOfferingBase & {
  images: string | string[];
  content_list?: string | null;
  country: GiftsendaCountry;
};

export type GiftsendaGetProductDetailsReqType = {
  id: number;
};

export type GiftsendaGetProductDetailsResType = {
  data: GiftsendaGiftOfferingDetails;
};

export type GiftsendaCreateOrderReqType = {
  orderDetails: {
    greetingCardText: string;
    productId: string;
  };
  recipientDetails: {
    firstName: string;
    lastName: string;
    phone: string;
  };
  shippingAddress: {
    city: string;
    country: string;
    state: string;
    street: string;
    zip: string;
  };
};

export type GiftsendaCreateOrderResType = {
  orderId: string;
};

export type GiftsendaOrderPaymentReqType = {
  orderId: string;
};

export type GiftsendaOrderStatus =
  | 'AWAITING_ACCEPTANCE'
  | 'CANCELLED'
  | 'DELIVERED'
  | 'FAILED'
  | 'GIFT_ACCEPTED'
  | 'INITIATED'
  | 'PENDING'
  | 'REFUNDED';

export type GiftsendaOrderResource = {
  externalOrderId?: string;
  orderId?: string;
  orderDetails?: {
    greetingCardText?: string;
    productId?: string;
    vendorPrice?: number;
    vendorShippingFees?: number;
    fees?: number;
    externalFees?: number;
  };
  recipientDetails?: {
    firstName?: string;
    lastName?: string;
    phone?: string;
  };
  shippingAddress?: {
    city?: string;
    country?: string;
    state?: string;
    street?: string;
    zip?: string;
  };
  createAndUpdateDetails?: {
    createDate?: string;
    updateDate?: string;
  };
  status?: GiftsendaOrderStatus;
  transactionRequestId?: string;
  vendorStatus?: string;
};

export type GiftsendaGetOrdersReqType = {
  limit: number;
  offset: number;
  orderId?: string;
  statuses?: string;
};

export type GiftsendaGetOrdersResType = {
  count?: number;
  orders?: GiftsendaOrderResource[];
};
