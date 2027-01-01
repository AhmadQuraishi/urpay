import {Util} from 'urpay/utils/index';
import BannersContainer from '../items/banners';
import BlockedUserModal from '../items/modals/blockedUserModal';
import SPayModal from '../items/modals/sPayModal';
import ParentModal from '../items/modals/parentsApprovalModal';
import {VisitorIdExpireModal} from '../items/modals/visitorIdExpireModal';
import NationalAddressModal from '../items/modals/nationalAddress';
import ScratchNWinModal from '../items/modals/scratchNWinModal';
import KycModal from '../items/modals/kycModal';
import SurveyModal from '../items/modals/surveyModal';
import BiometricsModal from '../items/modals/biometricsModal';
import InterstitialModal from '../items/modals/InterstitialModal';
import LoyaltyModal from '../items/modals/loyaltyModel';
import InactiveCardModal from '../items/modals/inactiveCardModal';
import PopularServices from '../items/sections/popularServices';
// import PartnersServices from '../items/sections/partnersServices';
import DashboardBanners from '../items/banners/dashboardBanners';
import OffersSection from '../items/sections/offersSection';
import StoreSection from '../items/sections/store';
import FamilyMembers from '../items/sections/familyMembers';
import TransactionsSection from '../items/sections/transactions';
import MoneyRequests from '../items/sections/moneyRequests';
import UrpaySection from '../items/sections/urpaySection';
import NotificationModal from '../items/modals/notificationModal';
import PromotionsSection from '../items/sections/promotionsSection';
import CardIssuedModal from "../items/modals/cardIssuedModal";
import {KidBlockedModal} from '../items/modals/kidBlockedModal';

// Dashboard Items
export const DASHBOARD_ITEMS = [
  {
    id: 'BannersContainer',
    priority: -2,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.none,
    dragable: false,
    name: 'Banner',
  },
  {
    id: 'DashboardBanners',
    priority: -1,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.DASHBOARD_CAROUSEL_BANNERS,
    dragable: false,
    name: 'Promotions',
  },
  {
    id: 'PromotionsSection',
    priority: -1,
    entitlementKey:
      Util.Constants.ITEM_ENTITLEMENTS.DASHBOARD_CAROUSEL_PROMOTIONS,
    dragable: false,
    name: 'Promotions',
  },
  {
    id: 'FamilyMembers',
    priority: 1,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.none,
    orderIcon: 'servicesSkeleton',
    dragable: true,
    name: 'neopDashboard.TurnOn.Section9',
  },
  {
    id: 'PopularServices',
    priority: 2,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.none,
    orderIcon: 'servicesSkeleton',
    dragable: true,
    name: 'neopDashboard.TurnOn.Section4',
  },
  // {
  //   id: 'PartnersServices',
  //   priority: 3,
  //   entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.PARTNER_OFFERS,
  //   dragable: true,
  //   orderIcon: 'servicesSkeleton',
  //   name: 'neopDashboard.TurnOn.Section8',
  // },
  {
    id: 'OffersSection',
    // priority: 4,
    priority: 5,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.PARTNER_OFFERS,
    dragable: true,
    orderIcon: 'offersSkeleton',
    name: 'neopDashboard.TurnOn.Section7',
  },
  // { Requested to be removed by Emad
  //   id: 'TransactionsSection',
  //   priority: 5,
  //   entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.none,
  //   dragable: true,
  //   orderIcon: 'RequestsSkeleton',
  //   name: 'neopDashboard.TurnOn.Section6',
  // },
  // {
  //   id: 'MoneyRequests',
  //   priority: 8,
  //   entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.MONEY_REQUEST,
  //   dragable: true,
  //   orderIcon: 'RequestsSkeleton',
  //   name: 'neopDashboard.TurnOn.Section2',
  // },
  {
    id: 'UrpaySection',
    priority: 4,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.none,
    dragable: true,
    orderIcon: 'cardsSkeleton',
    name: 'neopDashboard.TurnOn.Section3',
  },
  {
    id: 'StoreSection',
    priority: 7,
    entitlementKey: Util.Constants.ITEM_ENTITLEMENTS.SHOP_CONTAINER,
    dragable: true,
    orderIcon: 'topProductsSkeleton',
    name: 'neopDashboard.TurnOn.Section5',
  },
];

export const DASHBOARD_ITEMS_MAP = {
  BannersContainer: BannersContainer,
  DashboardBanners: DashboardBanners,
  PromotionsSection: PromotionsSection,
  FamilyMembers: FamilyMembers,
  PopularServices: PopularServices,
  // PartnersServices: PartnersServices,
  OffersSection: OffersSection,
    // TransactionsSection: TransactionsSection,
  MoneyRequests: MoneyRequests,
  UrpaySection: UrpaySection,
  StoreSection: StoreSection,
};

// Dashboard Modals
export const DASHBOARD_MODAL_HANDLER = 'DASHBOARD_MODAL_HANDLER';

// Dashboard General Modals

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
  IN_ACTIVE_CARD = 'DASHBOARD_MODAL_IN_ACTIVE_CARD',
  CARD_ISSUED = 'DASHBOARD_CARD_ISSUED_MODAL',
  KID_BLOCKED = 'DASHBOARD_MODAL_KID_BLOCKED',
}

export const DASHBOARD_MODALS = {
  [DASHBOARD_MODAL_NAME.SPAY]: SPayModal,

  [DASHBOARD_MODAL_NAME.VISITOR_ID_EXPIRED]: VisitorIdExpireModal,
  [DASHBOARD_MODAL_NAME.NATIONAL_ADDRESS]: NationalAddressModal,
  [DASHBOARD_MODAL_NAME.SCRATCHNWIN]: ScratchNWinModal,

  [DASHBOARD_MODAL_NAME.KYC]: KycModal,
  [DASHBOARD_MODAL_NAME.SURVEY]: SurveyModal,
  [DASHBOARD_MODAL_NAME.NOTIFICATION]: NotificationModal,

  [DASHBOARD_MODAL_NAME.BIOMETRICS]: BiometricsModal,
  [DASHBOARD_MODAL_NAME.PARENT_APPROVAL]: ParentModal,
  [DASHBOARD_MODAL_NAME.INTERSTITIAL]: InterstitialModal,
  [DASHBOARD_MODAL_NAME.BLOCK_USER]: BlockedUserModal,
  [DASHBOARD_MODAL_NAME.LOYALTY]: LoyaltyModal,
  [DASHBOARD_MODAL_NAME.IN_ACTIVE_CARD]: InactiveCardModal,
  [DASHBOARD_MODAL_NAME.CARD_ISSUED]: CardIssuedModal,
  [DASHBOARD_MODAL_NAME.KID_BLOCKED]: KidBlockedModal,
};

export const DASHBOARD_MODALS_AUTO = [
  NotificationModal,
  BiometricsModal,
  SPayModal,
  NationalAddressModal,
  ScratchNWinModal,
  KycModal,
  SurveyModal,
  ParentModal,
  InactiveCardModal,
  InterstitialModal,
  KidBlockedModal,
];

export const VIEW_STATUS = {
  ERROR: 'error',
  EMPTY: 'empty',
  SUCCESS: 'success',
  LOADING: 'loading',
  NONE: 'none',
} as const;

export const LOADING_DURATION = 2000;
