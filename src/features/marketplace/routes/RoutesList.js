// @flow

const MarketPlaceRoutesList = {
  DIGITAL: {
    PROMO_HISTORY: 'DigitalPromoHistory',
    DMPAddNewContact: 'DMPAddNewContact',
    GIFT_CONTACTS_LIST: 'GiftContactsList',
    GIFT_ENTER_CONTACT_NUMBER: 'GiftEnterContactNumber',
    GIFT_ENTER_CONTACT_NAME: 'GiftEnterContactName',
    GIFT_SELECT_CARD: 'GiftSelectCard',
    GIFT_PERSONALIZE_CARD: 'GiftPersonalizeCard',
    GIFT_PREVIEW_CARD: 'GiftPreviewCard',
    GIFT_HISTORY: 'DigitalGiftHistory',
    GIFT_DETAILS: 'DigitalGiftDetails',
    NEW_GIFT: 'DigitalNewGift',
    DigitalProductsSearch: 'DigitalProductsSearch', //this for backward compatibility to handle old deep links in banners
  },

  PHYSICAL: {
    PHYSICAL_ADD_DELIVERY_ADDRESS: 'PhysicalAddDeliveryAddress',
    PHYSICAL_MANAGE_DELIVERY_ADDRESSES: 'PhysicalManageDeliveryAddresses',
    PHYSICAL_RETURN_ITEMS: 'PhysicalReturnItems',
    PHYSICAL_RETURN_SUCCESS: 'PhysicalReturnSuccess',
  },
  MARKETPLACE_MAIN_PAGE: 'MarketPlaceMainPage',
  SEARCH: 'ProductsSearch',
  CATEGORY_SEARCH: 'ProductsCategorySearch',
  PROMOTIONAL_PRODUCT_SEARCH: 'PromotionalProductsSearch',
  MARKETPLACE_OTP: 'MarketPlaceOTP',
  MARKETPLACE_CHECKOUT: 'MarketPlaceCheckout',
  MARKETPLACE_ORDER_RESULT: 'MarketPlaceOrderResult',
  PAST_ORDER_DETAILS: 'MarketPlaceOrderDetails',
  PAST_ORDERS: 'MarketPlacePastOrders',
  SEARCH_SORT: 'SearchSort',
  CART: 'MarketPlaceCart',
  PRODUCT_DETAILS: 'ProductDetails',
  WISHLIST: 'MarketplaceWishlist',
};

export default MarketPlaceRoutesList;
