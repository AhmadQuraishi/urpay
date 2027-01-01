// @flow

import { Util } from 'src/util';

// Dashboard Items
export const DASHBOARD_ITEMS = [
  {
    id: 'BannersContainer',
    priority: -2,
    // ToDo EMAD please check this
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.none,
    dragable: false,
    name: 'Banner',
  },
  {
    id: 'PromotionsCarousel',
    priority: -1,
    entitlementKey:
      Util.Constants.ITEM_ENTITLEMENTS.DASHBOARD_CAROUSEL_PROMOTIONS,
    dragable: false,
    name: 'Promotions',
  },
  {
    id: 'DashboardBanners',
    priority: -1,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.DASHBOARD_CAROUSEL_BANNERS,
    dragable: false,
    name: 'Promotions',
  },
  {
    id: 'ServicesCarousel',
    priority: 3,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.none,
    dragable: true,
    orderIcon: 'BestOffersSkeleton',
    name: 'Home.Section2',
  },
  {
    id: 'UrpayCardsCarousel',
    priority: 4,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.none,
    dragable: true,
    orderIcon: 'CardsSkeleton',
    name: 'Home.Section10',
  },
  {
    id: 'MoneyRequestsList',
    priority: 5,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.MONEY_REQUEST,
    dragable: true,
    orderIcon: 'RequestsSkeleton',
    name: 'Home.Section7',
  },
  {
    id: 'StoreCarousel',
    priority: 6,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.SHOP_CONTAINER,
    dragable: true,
    orderIcon: 'DmpSkeleton',
    name: 'Home.Section3',
  },
  {
    id: 'OffersCarousel',
    priority: 7,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.PARTNER_OFFERS,
    dragable: true,
    orderIcon: 'BestOffersSkeleton',
    name: 'Home.Section5',
  },
  {
    id: 'VisaCarousel',
    priority: 8,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.VISA_OFFERS,
    dragable: true,
    orderIcon: 'BestOffersSkeleton',
    name: 'offers.visaOffers',
  },
];

// Dashboard Modals
export const DASHBOARD_MODAL_HANDLER = 'DASHBOARD_MODAL_HANDLER';

export enum DASHBOARD_MODAL_NAME {
  BLOCK_USER = 'DASHBOARD_MODAL_BLOCK_USER',
  SPAY = 'DASHBOARD_MODAL_SPAY',
  PARENT_APPROVAL = 'DASHBOARD_MODAL_PARENT_APPROVAL',
  VISITOR_ID_EXPIRED = 'DASHBOARD_MODAL_VISITOR_ID_EXPIRED',
  NATIONAL_ADDRESS = 'DASHBOARD_MODAL_NATIONAL_ADDRESS',
  SCRATCHNWIN = 'DASHBOARD_MODAL_SCRATCHNWIN',
  KYC = 'DASHBOARD_MODAL_KYC',
  SURVEY = 'DASHBOARD_MODAL_SURVEY',
  NOTIFICATION = 'DASHBOARD_MODAL_NOTIFICATION',
  BIOMETRICS = 'DASHBOARD_MODAL_BIOMETRICS',
  INTERSTITIAL = 'DASHBOARD_MODAL_INTERSTITIAL',
  LOYALTY = 'DASHBOARD_MODAL_LOYALTY',
  IN_ACTIVE_CARD = 'DASHBOARD_IN_ACTIVE_CARD_MODAL',
}
