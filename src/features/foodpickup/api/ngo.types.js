// @flow

import getTestId from 'urpay/utils/getTestId';
import type {APIResponseType} from 'urpay/utils/types';

export interface NGOInterface {
  getNGOToken(
    req: GetNgoTokenReqType
  ): Promise<{body: GetNgoTokenResType} & APIResponseType>;

  getSearchBranchesListNGO(
    req: GetSearchBranchesListNGOReqType
  ): Promise<{body: GetSearchBranchesListNGOResType} & APIResponseType>;

  getRestaurantList(
    req: GetRestaurantListReqType
  ): Promise<{body: GetRestaurantListResType} & APIResponseType>;

  getCuisines(
    req: GetCuisinesReqType
  ): Promise<{body: GetCuisinesResType} & APIResponseType>;

  findShopByBranchId(
    req: FindShopByBranchIdReqType
  ): Promise<{body: FindShopByBranchIdResType} & APIResponseType>;

  fetchMenuItems(
    req: FetchMenuItemsReqType
  ): Promise<{body: FetchMenuItemsResType} & APIResponseType>;

  fetchMenuCategories(
    req: FetchMenuCategoriesReqType
  ): Promise<{body: FetchMenuCategoriesResType} & APIResponseType>;

  getItemDetails(
    req: GetItemDetailsReqType
  ): Promise<{body: GetItemDetailsResType} & APIResponseType>;

  getOrderHistory(
    req: GetOrderHistoryReqType
  ): Promise<{body: GetOrderHistoryResType} & APIResponseType>;

  getOrderDetailsByID(
    req: GetOrderDetailsReqType
  ): Promise<{body: GetOrderDetailsResType} & APIResponseType>;

  CancelUserOrder(
    req: CancelUserOrderReqType
  ): Promise<{body: CancelUserOrderResType} & APIResponseType>;

  validateCart(
    req: ValidateCartReqType
  ): Promise<{body: ValidateCartResType} & APIResponseType>;

  placeOrder(
    req: PlaceOrderReqType
  ): Promise<{body: PlaceOrderResType} & APIResponseType>;

  getNGOConfigurations(
    req: GetNGOConfigurationsReqType
  ): Promise<{body: GetNGOConfigurationsResType} & APIResponseType>;

  initiatePaymentNGO(
    req: InitiatePaymentNGOReqType
  ): Promise<{body: InitiatePaymentNGOResType} & APIResponseType>;

  confirmPaymentNGO(
    req: ConfirmPaymentNGOReqType
  ): Promise<{body: ConfirmPaymentNGOResType} & APIResponseType>;

  userOrderReceived(
    req: UserOrderReceivedReqType
  ): Promise<{body: UserOrderReceivedResType} & APIResponseType>;

  userCarArrived(
    req: UserCarArrivedReqType
  ): Promise<{body: UserCarArrivedResType} & APIResponseType>;

  getCarAssets(
    req: GetCarAssetsReqType
  ): Promise<{body: GetCarAssetsResType} & APIResponseType>;

  deleteUserCar(
    req: DeleteUserCarReqType
  ): Promise<{body: DeleteUserCarResType} & APIResponseType>;

  getUserCars(
    req: GetUserCarsReqType
  ): Promise<{body: GetUserCarsResType} & APIResponseType>;

  addUserCar(
    req: AddUserCarReqType
  ): Promise<{body: AddUserCarResType} & APIResponseType>;

  checkPromoCode(
    req: CheckPromoCodeReqType
  ): Promise<{body: CheckPromoCodeResType} & APIResponseType>;

  getRateReasons(
    req: GetRateReasonsReqType
  ): Promise<{body: GetRateReasonsResType} & APIResponseType>;

  rateOrder(
    req: RateOrderReqType
  ): Promise<{body: RateOrderResType} & APIResponseType>;

  getRejectionReasons(
    req: RejectionReasonsReqType
  ): Promise<{body: RejectionReasonsResType} & APIResponseType>;
}

export type GetNgoTokenReqType = {
  purpose: string,
};
export type GetNgoTokenResType = {
  token: string,
  type: string,
};
export type FindShopByBranchIdReqType = {
  branch_id: string,
};
export type FindShopByBranchIdResType = {
  id: number,
  name: string,
  name_ar: string,
  street: string,
  street_ar: string,
  open: boolean,
  isopen: boolean,
  cover_image: string,
  cover_image_path: string,
  location: string,
  lat: string,
  lng: string,
  cuisines: string,
  distance: number,
  closure_time: {
    closes_in: string,
    next_close: string,
    next_open: string,
    opens_in: string,
  },
  vendor: {
    name: string,
    name_ar: string,
    image: string,
    avatar: string,
    id: number,
    prep_time: number,
  },
};

export type GetSearchBranchesListNGOReqType = {
  //pageSize: number,
  lat: number,
  lng: number,
  paginated?: number,
  query: string,
  limit: number,
  page: number,
  distance?: number,
  type: string,
};
export type GetSearchBranchesListNGOResType = {
  id: number,
  ref_id: string,
  vendor_id: number,
  city_id: number,
  square_id: number,
  cover_image: string,
  open: boolean,
  name: string,
  name_ar: string,
  phone: string,
  street: string,
  street_ar: string,
  location: string,
  lat: number,
  lng: number,
  radius: number,
  created_at: string,
  collection_methods: [string],
  distance: number,
  isopen: boolean,
  cuisines: string,
  cover_image_path: string,
  vendor: {
    id: number,
    admin_id: number,
    name: string,
    name_ar: string,
    is_foodics: number,
    is_americana: number,
    migrated_at: string,
    ref_id: string,
    email: string,
    company_name_in_bank: string,
    bank_name: string,
    bank_account: string,
    image: string,
    ngo: number,
    old_active: number,
    prep_time: number,
    country_id: number,
    has_ability_for_edit_menu: number,
    created_at: string,
    vat_number: string,
    avatar: string,
    cuisines_translated: string,
    country: {
      id: number,
      name: string,
      name_ar: string,
      timezone: string,
      currency_code: string,
      phone_prefix: string,
      created_at: string,
      updated_at: string,
    },
  },
  city: {
    id: number,
    name: string,
    name_ar: string,
    country: string,
    lat: string,
    lng: string,
  },
};

export type GetRestaurantListReqType = {
  lat: string,
  lng: string,
  paginated: number,
  limit: number,
  page: number,
  distance: number,
  query: string,
  address: string,
  vendor_id: string,
  sort_by: string,
  cuisine_ids: string,
  has_menus: string,
};
export type GetRestaurantListResType = {
  id: number,
  cover_image_path: string,
  open: boolean,
  name: string,
  name_ar: string,
  phone: number,
  street: string,
  distance: number,
  street_ar: string,
  location: string,
  lat: number,
  lng: number,
  radius: number,
  collection_methods: any,
  isopen: boolean,
  cuisines: string,
  vendor: {
    name: string,
    vendor_id: number,
    name_ar: string,
    is_foodics: boolean,
    is_americana: null,
    image: string,
    ngo: number,
    prep_time: number,
    avatar: string,
    cuisines_translated: string,
  },
};

export type GetCuisinesReqType = {};
export type GetCuisinesResType = {
  id: number,
  name: string,
  name_ar: string,
  image_path: string,
};

export type FetchMenuItemsReqType = {
  lat: string,
  lng: string,
  lang: string,
  paginated: number,
  limit: number,
  page: number,
  query: string,
  vendor_id: string,
  branch_id: string,
  category_id: string,
};
export type FetchMenuItemsResType = {
  id: number,
  name: string,
  name_ar: string,
  details: string,
  details_ar: string,
  price: number,
  calories: number,
  img: string,
  category: {
    id: string,
    vendor_id: string,
    name: string,
    name_ar: string,
  },
  addons_group: [
    {
      name_en: string,
      name_ar: string,
      name: string,
      addons: [
        {
          id: string,
          name_en: string,
          name_ar: string,
          calories: number,
          price: number,
          min: number,
          max: number,
          name: string,
        },
      ],
    },
  ],
  vendor: {
    avatar: string,
    admin_id: number,
    branches: [
      {
        id: string,
        name: string,
        street: string,
        street_ar: string,
        cover_image: string,
        open: string,
        lat: string,
        lng: string,
        distance: string,
      },
    ],
  },
};

export type FetchMenuCategoriesReqType = {
  paginated: number,
  limit: number,
  page: number,
  query: string,
  vendor_id: string,
  branch_id: string,
  with_products: string,
  lang: string,
};

export type FetchMenuCategoriesResType = {
  id: string,
  vendor_id: string,
  name: string,
  name_ar: string,
  ref_id: string,
  visible_items_count: number,
  hidden_items_count: number,
};

export type GetItemDetailsReqType = {
  vendor_id?: string,
  menu_id: string,
  branch_id?: string,
};
export type GetItemDetailsResType = {
  id: number,
  vendor_id: number,
  category_id: number,
  name: string,
  name_ar: string,
  details: string,
  details_ar: string,
  price: number,
  calories: string,
  hidden: false,
  img: string,
  category: {
    id: number,
    vendor_id: number,
    name: string,
    name_ar: string,
  },
  addons_group: Array<string>,
  availability: string,
  vendor: {
    id: number,
    admin_id: number,
    name: string,
    name_ar: string,
    is_foodics: number,
    is_americana: number,
    migrated_at: string,
    email: string,
    image: string,
    ngo: number,
    prep_time: 15,
    country_id: string,
    has_ability_for_edit_menu: number,
    created_at: string,
    vat_number: number,
    avatar: string,
    country: {
      id: string,
      name_ar: string,
      name_en: string,
      timezone: string,
      currency_code: string,
      created_at: string,
      updated_at: string,
    },
    branches: [
      {
        id: number,
        vendor_id: number,
        city_id: number,
        cover_image: string,
        open: boolean,
        name: string,
        name_ar: string,
        phone: number,
        street: string,
        street_ar: string,
        location: string,
        lat: number,
        lng: number,

        created_at: string,
        cuisines: string,
        distance: number,
        cover_image_path: string,
        vendor: {
          id: number,
          admin_id: number,
          name: number,
          name_ar: number,
          is_foodics: number,
          is_americana: number,
          email: string,
          image: string,
          ngo: number,
          prep_time: number,
          country_id: string,
          has_ability_for_edit_menu: number,
          created_at: string,
          vat_number: number,
          avatar: string,
        },
      },
    ],
  },
};

export type GetOrderHistoryReqType = {
  paginated: number,
  limit: number,
  page: number,
  branch_id: string,
  vendor_id: string,
  sort: string,
  start_date: string,
  end_date: string,
  status: string,
};
export type GetOrderHistoryResType = {
  arrived_at?: string,
  branch: {
    city: {
      country: string,
      id: number,
      lat: number,
      lng: number,
      name: string,
      name_ar: string,
    },
    city_id: number,
    collection_methods: [string],
    cover_image: string,
    cover_image_path: string,
    created_at: string,
    id: number,
    lat: number,
    lng: number,
    location: string,
    name: string,
    name_ar: string,
    open: boolean,
    phone: string,
    radius: number,
    ref_id: string,
    street: string,
    street_ar: string,
    vendor: {
      admin_id: number,
      avatar: string,
      country: {
        currency_code: string,
        created_at: string,
        id: string,
        name_ar: string,
        name_en: string,
        phone_prefix: string,
        timezone: string,
        updated_at: string,
      },
      county_id: string,
      created_at: string,
      cuisines_translated: string,
      email: string,
      id: number,
      image: string,
      is_americana: boolean,
      is_foodics: boolean,
      name: string,
      name_ar: string,
      ngo: number,
      prep_time: number,
      ref_id: string,
      vat_number: string,
    },
    vendor_id: number,
  },
  branch_id: number,
  cancelled_at?: string,
  country: {
    created_at: string,
    currency_code: string,
    id: string,
    name_ar: string,
    name_en: string,
    phone_prefix: string,
    timezone: string,
    updated_at: string,
  },
  country_id: string,
  created_at: string,
  details: [
    {
      addon_price: number,
      addons: [
        {
          addon_group_id: number,
          calories: number,
          created_at: string,
          id: number,
          is_active: boolean,
          max: number,
          min: number,
          name: string,
          name_ar: string,
          name_en: string,
          pivot: [Object],
          price: number,
          ref_id: string,
          updated_at: string,
        },
      ],
      created_at: string,
      id: number,
      menu: {
        addons: [
          {
            addons: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            created_at: string,
            id: number,
            items: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            max: number,
            min: number,
            name: string,
            name_ar: string,
            name_en: string,
            pivot: [Object],
            ref_id: string,
            type: string,
            updated_at: string,
            vendor_id: number,
          },
        ],
        addons_group: [
          {
            addons: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            created_at: string,
            id: number,
            items: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            max: number,
            min: number,
            name: string,
            name_ar: string,
            name_en: string,
            pivot: [Object],
            ref_id: string,
            type: string,
            updated_at: string,
            vendor_id: number,
          },
        ],
        calories: number,
        category: {
          id: number,
          ref_id: string,
          vendor_id: number,
          name: string,
          name_ar: string,
        },
        category_id: number,
        details: string,
        details_ar: string,
        hidden: boolean,
        hide_from_branches: [number],
        id: number,
        img: string,
        name: string,
        name_ar: string,
        price: number,
        ref_id: string,
        vendor_id: number,
      },
      menu_id: number,
      order_id: number,
      price: number,
      qty: number,
      returned_item_count: number,
      summary: Object,
      total_price: number,
      updated_at: string,
    },
  ],
  id: number,
  info?: {
    id: number,
    order_id: number,
    status: string,
    created_at?: string,
    updated_at?: string,
  },
  instructions?: string,
  lat?: number,
  lng?: number,
  max_partner_accept_timeout?: number,
  order_comments: [string],
  paid?: boolean,
  paid_at?: string,
  prep_time: number,
  price: number,
  qty: number,
  ref_id: string,
  reject_message?: string,
  rejected_at?: string,
  seen?: boolean,
  status: string,
  summary: Object,
  type?: string,
  updated_at: string,
  useWallet?: boolean,
  user: {
    avatar: string,
    avatar_uploaded: string,
    cars: [],
    dob: string,
    email: string,
    id: number,
    mobile: string,
    name: string,
    notification_count: number,
    phone: string,
    ref_code: string,
    user_comments: [string],
    user_country: {
      created_at: string,
      currency_code: string,
      id: string,
      name_ar: string,
      name_en: string,
      phone_prefix: string,
      timezone: string,
      updated_at: string,
    },
    wallet: number,
  },
  user_car_id: number,
  user_id: number,
  user_reject_message: string,
  vendor: {
    admin_id?: number,
    avatar?: string,
    country?: {
      id: string,
      name_ar: string,
      name_en: string,
      timezone: string,
      currency_code: string,
      phone_prefix: string,
      created_at: string,
      updated_at: string,
    },
    country_id?: string,
    created_at?: string,
    cuisines_translated?: string,
    email?: string,
    id: number,
    img?: string,
    is_americana?: boolean,
    is_foodics?: boolean,
    name: string,
    name_ar: string,
    ngo?: number,
    prep_time?: number,
    ref_id?: string,
    vat_number?: string,
  },
  vendor_id: number,
  vendor_percent: number,
};

export type GetOrderDetailsReqType = {
  orderId: string,
};
export type GetOrderDetailsResType = {
  arrived_at?: string,
  branch: {
    city: {
      country: string,
      id: number,
      lat: number,
      lng: number,
      name: string,
      name_ar: string,
    },
    city_id: number,
    collection_methods: [string],
    cover_image: string,
    cover_image_path: string,
    created_at: string,
    id: number,
    lat: number,
    lng: number,
    location: string,
    name: string,
    name_ar: string,
    open: boolean,
    phone: string,
    radius: number,
    ref_id: string,
    street: string,
    street_ar: string,
    vendor: {
      admin_id: number,
      avatar: string,
      country: {
        currency_code: string,
        created_at: string,
        id: string,
        name_ar: string,
        name_en: string,
        phone_prefix: string,
        timezone: string,
        updated_at: string,
      },
      county_id: string,
      created_at: string,
      cuisines_translated: string,
      email: string,
      id: number,
      image: string,
      is_americana: boolean,
      is_foodics: boolean,
      name: string,
      name_ar: string,
      ngo: number,
      prep_time: number,
      ref_id: string,
      vat_number: string,
    },
    vendor_id: number,
  },
  branch_id: number,
  cancelled_at?: string,
  country: {
    created_at: string,
    currency_code: string,
    id: string,
    name_ar: string,
    name_en: string,
    phone_prefix: string,
    timezone: string,
    updated_at: string,
  },
  country_id: string,
  created_at: string,
  details: [
    {
      addon_price: number,
      addons: [
        {
          addon_group_id: number,
          calories: number,
          created_at: string,
          id: number,
          is_active: boolean,
          max: number,
          min: number,
          name: string,
          name_ar: string,
          name_en: string,
          pivot: [Object],
          price: number,
          ref_id: string,
          updated_at: string,
        },
      ],
      created_at: string,
      id: number,
      menu: {
        addons: [
          {
            addons: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            created_at: string,
            id: number,
            items: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            max: number,
            min: number,
            name: string,
            name_ar: string,
            name_en: string,
            pivot: [Object],
            ref_id: string,
            type: string,
            updated_at: string,
            vendor_id: number,
          },
        ],
        addons_group: [
          {
            addons: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            created_at: string,
            id: number,
            items: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            max: number,
            min: number,
            name: string,
            name_ar: string,
            name_en: string,
            pivot: [Object],
            ref_id: string,
            type: string,
            updated_at: string,
            vendor_id: number,
          },
        ],
        calories: number,
        category: {
          id: number,
          ref_id: string,
          vendor_id: number,
          name: string,
          name_ar: string,
        },
        category_id: number,
        details: string,
        details_ar: string,
        hidden: boolean,
        hide_from_branches: [number],
        id: number,
        img: string,
        name: string,
        name_ar: string,
        price: number,
        ref_id: string,
        vendor_id: number,
      },
      menu_id: number,
      order_id: number,
      price: number,
      qty: number,
      returned_item_count: number,
      total_price: number,
      summary: Object,
      updated_at: string,
    },
  ],
  id: number,
  info?: {
    id: number,
    order_id: number,
    status: string,
    created_at?: string,
    updated_at?: string,
  },
  instructions?: string,
  lat?: number,
  lng?: number,
  max_partner_accept_timeout?: number,
  order_comments: [string],
  order_rate?: {
    id: number,
    rate: number,
    comment: string,
    rating_reasons: [
      {
        id: number,
        reason_des_ar: string,
        reason_des_en: string,
      },
    ],
  },
  paid?: boolean,
  paid_at?: string,
  prep_time: number,
  price: number,
  qty: number,
  ready_for_rating?: boolean,
  ref_id: string,
  reject_message?: string,
  rejected_at?: string,
  seen?: boolean,
  status: string,
  summary: Object,
  type?: string,
  updated_at: string,
  useWallet?: boolean,
  user: {
    avatar: string,
    avatar_uploaded: string,
    cars: [],
    dob: string,
    email: string,
    id: number,
    mobile: string,
    name: string,
    notification_count: number,
    phone: string,
    ref_code: string,
    user_comments: [string],
    user_country: {
      created_at: string,
      currency_code: string,
      id: string,
      name_ar: string,
      name_en: string,
      phone_prefix: string,
      timezone: string,
      updated_at: string,
    },
    wallet: number,
  },
  user_car_id: number,
  user_id: number,
  user_reject_message: string,
  vendor: {
    admin_id?: number,
    avatar?: string,
    country?: {
      id: string,
      name_ar: string,
      name_en: string,
      timezone: string,
      currency_code: string,
      phone_prefix: string,
      created_at: string,
      updated_at: string,
    },
    country_id?: string,
    created_at?: string,
    cuisines_translated?: string,
    email?: string,
    id: number,
    img?: string,
    is_americana?: boolean,
    is_foodics?: boolean,
    name: string,
    name_ar: string,
    ngo?: number,
    prep_time?: number,
    ref_id?: string,
    vat_number?: string,
  },
  vendor_id: number,
  vendor_percent: number,
};

export type CancelUserOrderReqType = {
  id: number,
  cancel_reason: string,
};
export type CancelUserOrderResType = {
  body: {
    data: {
      order: Object,
    },
  },
};

export type RejectionReasonsReqType = {
  status: string,
};
export type RejectionReasonsResType = {
  body: {
    data: [
      {
        title_ar: string,
        title_en: string,
      },
    ],
    errors: [string],
  },
};

export type ValidateCartReqType = {
  vendor_id: number,
  branch_id: number,
  type: 'personal',
  car_id: number,
  card_id: number,
  useWallet: boolean,
  coupon_code: string,
  items: {
    menu_id: string,
    qty: number,
    addon_ids: number[],
    addon_ids_qty: {},
  }[],
};

/*
 * Check update configurations is an api that returns ngo configurations for the app
 * 1- worker_interval: the interval of the worker that checks for the orders that are not accepted by the vendor (in milliseconds)
 * 2- limit_user_distance_to_arrive: the distance that the user can press I arrived to the vendor (in meters)
 * 3- limit_user_time: the time that the user can arrive to the vendor (in minutes)
 * 4- order_time: the time that the user will wait till the order gets accepted (in seconds) if the order is not
 * accepted during this time the order will be marked as timedout
 * */
export type GetNGOConfigurationsReqType = {};
export type GetNGOConfigurationsResType = {
  worker_interval: number,
  limit_user_distance_to_arrive: number,
  limit_user_time: number,
  order_time: number,
};

export type ValidateCartResType = {
  total_discount: number,
  total_price_before_discount: number,
  total_price_after_discount: number,
  total_price_after_vat: number,
  cash_back_value: number,
  cash_back_type: string,
  vat_value: number,
  delivery_value: number,
  cartItems: any,
} | null;

export type PlaceOrderReqType = {instructions?: string} & ValidateCartReqType;
export type PlaceOrderResType = Object;

export type UserOrderReceivedReqType = {
  id: number,
};
export type UserOrderReceivedResType = {
  arrived_at?: string,
  branch: {
    city: {
      country: string,
      id: number,
      lat: number,
      lng: number,
      name: string,
      name_ar: string,
    },
    city_id: number,
    collection_methods: [string],
    cover_image: string,
    cover_image_path: string,
    created_at: string,
    id: number,
    lat: number,
    lng: number,
    location: string,
    name: string,
    name_ar: string,
    open: boolean,
    phone: string,
    radius: number,
    ref_id: string,
    street: string,
    street_ar: string,
    vendor: {
      admin_id: number,
      avatar: string,
      country: {
        currency_code: string,
        created_at: string,
        id: string,
        name_ar: string,
        name_en: string,
        phone_prefix: string,
        timezone: string,
        updated_at: string,
      },
      county_id: string,
      created_at: string,
      cuisines_translated: string,
      email: string,
      id: number,
      image: string,
      is_americana: boolean,
      is_foodics: boolean,
      name: string,
      name_ar: string,
      ngo: number,
      prep_time: number,
      ref_id: string,
      vat_number: string,
    },
    vendor_id: number,
  },
  branch_id: number,
  cancelled_at?: string,
  country: {
    created_at: string,
    currency_code: string,
    id: string,
    name_ar: string,
    name_en: string,
    phone_prefix: string,
    timezone: string,
    updated_at: string,
  },
  country_id: string,
  created_at: string,
  details: [
    {
      addon_price: number,
      addons: [
        {
          addon_group_id: number,
          calories: number,
          created_at: string,
          id: number,
          is_active: boolean,
          max: number,
          min: number,
          name: string,
          name_ar: string,
          name_en: string,
          pivot: [Object],
          price: number,
          ref_id: string,
          updated_at: string,
        },
      ],
      created_at: string,
      id: number,
      menu: {
        addons: [
          {
            addons: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            created_at: string,
            id: number,
            items: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            max: number,
            min: number,
            name: string,
            name_ar: string,
            name_en: string,
            pivot: [Object],
            ref_id: string,
            type: string,
            updated_at: string,
            vendor_id: number,
          },
        ],
        addons_group: [
          {
            addons: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            created_at: string,
            id: number,
            items: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            max: number,
            min: number,
            name: string,
            name_ar: string,
            name_en: string,
            pivot: [Object],
            ref_id: string,
            type: string,
            updated_at: string,
            vendor_id: number,
          },
        ],
        calories: number,
        category: {
          id: number,
          ref_id: string,
          vendor_id: number,
          name: string,
          name_ar: string,
        },
        category_id: number,
        details: string,
        details_ar: string,
        hidden: boolean,
        hide_from_branches: [number],
        id: number,
        img: string,
        name: string,
        name_ar: string,
        price: number,
        ref_id: string,
        vendor_id: number,
      },
      menu_id: number,
      order_id: number,
      price: number,
      qty: number,
      returned_item_count: number,
      total_price: number,
      updated_at: string,
    },
  ],
  id: number,
  info?: {
    id: number,
    order_id: number,
    status: string,
    created_at?: string,
    updated_at?: string,
  },
  instructions?: string,
  lat?: number,
  lng?: number,
  max_partner_accept_timeout?: number,
  order_comments: [string],
  paid?: boolean,
  paid_at?: string,
  prep_time: number,
  price: number,
  qty: number,
  ref_id: string,
  reject_message?: string,
  rejected_at?: string,
  seen?: boolean,
  status: string,
  type?: string,
  updated_at: string,
  useWallet?: boolean,
  user: {
    avatar: string,
    avatar_uploaded: string,
    cars: [],
    dob: string,
    email: string,
    id: number,
    mobile: string,
    name: string,
    notification_count: number,
    phone: string,
    ref_code: string,
    user_comments: [string],
    user_country: {
      created_at: string,
      currency_code: string,
      id: string,
      name_ar: string,
      name_en: string,
      phone_prefix: string,
      timezone: string,
      updated_at: string,
    },
    wallet: number,
  },
  user_car_id: number,
  user_id: number,
  user_reject_message: string,
  vendor: {
    admin_id?: number,
    avatar?: string,
    country?: {
      id: string,
      name_ar: string,
      name_en: string,
      timezone: string,
      currency_code: string,
      phone_prefix: string,
      created_at: string,
      updated_at: string,
    },
    country_id?: string,
    created_at?: string,
    cuisines_translated?: string,
    email?: string,
    id: number,
    img?: string,
    is_americana?: boolean,
    is_foodics?: boolean,
    name: string,
    name_ar: string,
    ngo?: number,
    prep_time?: number,
    ref_id?: string,
    vat_number?: string,
  },
  vendor_id: number,
  vendor_percent: number,
};

export type InitiatePaymentNGOReqType = {
  sourceWalletNumber: string,
  orderId: number,
  orderCurrency: string,
  merchantBrandNameAr: string,
  merchantBrandNameEn: string,
};

export type InitiatePaymentNGOResType = {otpReference: string};
export type ConfirmPaymentNGOReqType = {
  sourceWalletNumber: string,
  orderId: number,
  orderCurrency: string,
  merchantBrandNameAr: string,
  merchantBrandNameEn: string,
  otpReference: string,
  otp: string,
};

export type ConfirmPaymentNGOResType = {};

export type UserCarArrivedReqType = {
  id: number,
};
export type UserCarArrivedResType = {
  arrived_at?: string,
  branch: {
    city: {
      country: string,
      id: number,
      lat: number,
      lng: number,
      name: string,
      name_ar: string,
    },
    city_id: number,
    collection_methods: [string],
    cover_image: string,
    cover_image_path: string,
    created_at: string,
    id: number,
    lat: number,
    lng: number,
    location: string,
    name: string,
    name_ar: string,
    open: boolean,
    phone: string,
    radius: number,
    ref_id: string,
    street: string,
    street_ar: string,
    vendor: {
      admin_id: number,
      avatar: string,
      country: {
        currency_code: string,
        created_at: string,
        id: string,
        name_ar: string,
        name_en: string,
        phone_prefix: string,
        timezone: string,
        updated_at: string,
      },
      county_id: string,
      created_at: string,
      cuisines_translated: string,
      email: string,
      id: number,
      image: string,
      is_americana: boolean,
      is_foodics: boolean,
      name: string,
      name_ar: string,
      ngo: number,
      prep_time: number,
      ref_id: string,
      vat_number: string,
    },
    vendor_id: number,
  },
  branch_id: number,
  cancelled_at?: string,
  country: {
    created_at: string,
    currency_code: string,
    id: string,
    name_ar: string,
    name_en: string,
    phone_prefix: string,
    timezone: string,
    updated_at: string,
  },
  country_id: string,
  created_at: string,
  details: [
    {
      addon_price: number,
      addons: [
        {
          addon_group_id: number,
          calories: number,
          created_at: string,
          id: number,
          is_active: boolean,
          max: number,
          min: number,
          name: string,
          name_ar: string,
          name_en: string,
          pivot: [Object],
          price: number,
          ref_id: string,
          updated_at: string,
        },
      ],
      created_at: string,
      id: number,
      menu: {
        addons: [
          {
            addons: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            created_at: string,
            id: number,
            items: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            max: number,
            min: number,
            name: string,
            name_ar: string,
            name_en: string,
            pivot: [Object],
            ref_id: string,
            type: string,
            updated_at: string,
            vendor_id: number,
          },
        ],
        addons_group: [
          {
            addons: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            created_at: string,
            id: number,
            items: [
              {
                addon_group_id: number,
                calories: number,
                created_at: string,
                id: number,
                is_active: boolean,
                max: number,
                min: number,
                name: string,
                name_ar: string,
                name_en: string,
                price: number,
                ref_id: string,
                updated_at: string,
              },
            ],
            max: number,
            min: number,
            name: string,
            name_ar: string,
            name_en: string,
            pivot: [Object],
            ref_id: string,
            type: string,
            updated_at: string,
            vendor_id: number,
          },
        ],
        calories: number,
        category: {
          id: number,
          ref_id: string,
          vendor_id: number,
          name: string,
          name_ar: string,
        },
        category_id: number,
        details: string,
        details_ar: string,
        hidden: boolean,
        hide_from_branches: [number],
        id: number,
        img: string,
        name: string,
        name_ar: string,
        price: number,
        ref_id: string,
        vendor_id: number,
      },
      menu_id: number,
      order_id: number,
      price: number,
      qty: number,
      returned_item_count: number,
      total_price: number,
      updated_at: string,
    },
  ],
  id: number,
  info?: {
    id: number,
    order_id: number,
    status: string,
    created_at?: string,
    updated_at?: string,
  },
  instructions?: string,
  lat?: number,
  lng?: number,
  max_partner_accept_timeout?: number,
  order_comments: [string],
  paid?: boolean,
  paid_at?: string,
  prep_time: number,
  price: number,
  qty: number,
  ref_id: string,
  reject_message?: string,
  rejected_at?: string,
  seen?: boolean,
  status: string,
  type?: string,
  updated_at: string,
  useWallet?: boolean,
  user: {
    avatar: string,
    avatar_uploaded: string,
    cars: [],
    dob: string,
    email: string,
    id: number,
    mobile: string,
    name: string,
    notification_count: number,
    phone: string,
    ref_code: string,
    user_comments: [string],
    user_country: {
      created_at: string,
      currency_code: string,
      id: string,
      name_ar: string,
      name_en: string,
      phone_prefix: string,
      timezone: string,
      updated_at: string,
    },
    wallet: number,
  },
  user_car_id: number,
  user_id: number,
  user_reject_message: string,
  vendor: {
    admin_id?: number,
    avatar?: string,
    country?: {
      id: string,
      name_ar: string,
      name_en: string,
      timezone: string,
      currency_code: string,
      phone_prefix: string,
      created_at: string,
      updated_at: string,
    },
    country_id?: string,
    created_at?: string,
    cuisines_translated?: string,
    email?: string,
    id: number,
    img?: string,
    is_americana?: boolean,
    is_foodics?: boolean,
    name: string,
    name_ar: string,
    ngo?: number,
    prep_time?: number,
    ref_id?: string,
    vat_number?: string,
  },
  vendor_id: number,
  vendor_percent: number,
};
export type DeleteUserCarReqType = {
  carId?: number,
};
export type DeleteUserCarResType = {
  status: boolean,
  msg: string,
  data: {},
  errors: [string],
};
export type GetUserCarsReqType = {};
export type GetUserCarsResType = {
  status: boolean,
  msg: string,
  data: {
    cars: {
      data: [
        {
          _id: string,
          car_color_id: number,
          car_make_id: number,
          car_type_id: number,
          color: {
            color: string,
            id: number,
            name: string,
            name_ar: string,
          },
          created_at: string,
          deleted_at: string,
          hidden: boolean,
          id: number,
          image_path: string,
          integration_type: string,
          is_default: boolean,
          make: {
            id: number,
            image: string,
            name: string,
            name_ar: string,
          },
          name: string,
          plate: string,
          type: {
            id: number,
            name: string,
            name_ar: string,
            image: string,
          },
          updated_at: string,
          user_id: string,
          year: string,
        },
      ],
    },
  },
  errors: [string],
};
export type AddUserCarReqType = {
  carTypeId: number,
  carMakeId: number,
  carColorId: number,
  name: string,
  year: string,
  plate: string,
  isDefault: boolean,
};
export type AddUserCarResType = {
  car_make_id: number,
  car_type_id: number,
  car_color_id: number,
  name: string,
  plate: string,
  is_default: number,
};
export type GetCarAssetsReqType = {};
export type GetCarAssetsResType = {
  colors: [
    {
      id: number,
      name: string,
      name_ar: string,
      color: string,
    },
  ],
  types: [
    {
      id: number,
      name: string,
      name_ar: string,
      image: string,
    },
  ],
  makes: [
    {
      id: number,
      name: string,
      name_ar: string,
      image: string,
    },
  ],
};

export type CheckPromoCodeReqType = {
  code: string,
  vendor_id: number,
  branch_id: number,
  total_order_price: number,
};

export type AddNewLocationReqType = {
  lat: number,
  lng: number,
  name: string,
  address: String,
  is_default: boolean,
};

export type AddNewLocationResType = {
  body: any,
};

export type GetLocationsListReqType = {};

export type GetLocationsListResType = {
  body: any,
};

export type DeleteLocationReqType = {
  locationId: number,
};

export type DeleteLocationResType = {
  body: any,
};
export type UpdateLocationReqType = {
  lat: number,
  lng: number,
  name: string,
  address: String,
  is_default: boolean,
  locationId: number,
};
export type UpdateLocationResType = {
  body: any,
};
export type CheckPromoCodeResType = {};

export type GetLastOrderReqType = {};

export type GetLastOrderResType = {
  body: any,
};
export type GetRateReasonsReqType = {};
export type GetRateReasonsResType = {
  data: {
    rating_reasons: [
      {
        weight: string,
        description_ar: string,
        description_en: string,
        linked_reasons: [
          {
            id: string,
            reason_des_ar: string,
            reason_des_en: string,
          },
        ],
      },
    ],
  },
};

export type RateOrderReqType = {
  order_rate: number,
  rating_reasons: [number],
};
export type RateOrderResType = {};
