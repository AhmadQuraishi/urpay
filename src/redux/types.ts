import type {WalletTypes} from '../util/types';
import type {GetRatingFNResType} from '../api/general.types';
import type {UpgradeConsumerRulesType} from '../api/consumerMng.types';
import {FamilyProfileDetailsInquiryResType} from '../api/family.types';

import {LOGIN_STATUS_TYPE} from 'urpay/redux/redux.actions';
import {ThemeType} from 'urpay/types';
import {Util} from '../util';
import {GiftModeType} from 'src/features/marketplace/screens/landingPage/types';

export type LoginProcessDataType = {
  mobile?: string;
  poiNumber?: string;
  otp?: string;
  otpRef?: string;
  otpToken?: string;
  passcode?: string;
  absherOTPEcho?: string;
  absherOTPRef?: string;
  isTahakookVerified?: boolean;
  arbOTPEcho?: string;
  arbOTPRef?: string;
  deviceId?: string;
  securityToken?: string;
  refreshSecurityToken?: string;
  isChangeMobile?: boolean;
  isChangeMobileRequireVerification?: boolean;
  isDefault?: boolean;
  requiredFields?: Array<string>;
  otpPurpose?: string;
  isRegistered?: boolean;
  profileChangeMobile?: boolean;
  showPasscode?: boolean; //this will be used when the user clicks on logout & it will be cleared after reaching to passcode
  strapiToken?: {
    content?: string;
    iv?: string;
  };
  firebaseToken?: string;
  allowedGetContacts?: boolean;
  isIdValidated?: boolean;
  referrerId?: string;
  dateOfBirth?: string;
  isHijri?: boolean;
  isKid?: boolean;
  pendingTermsAndConditionVersion?: string | null;
  isEDDSurveyRequired?: boolean;
};

export type ShowComingSoonType = boolean;

export type LoginStatusType =
  | null
  | LOGIN_STATUS_TYPE['USER_LOGGED_IN']
  | LOGIN_STATUS_TYPE['DEVICE_NOT_REGISTERED']
  | LOGIN_STATUS_TYPE['DEVICE_LOGGED_IN'];

export type UserLocationType = {
  lat: string;
  long: string;
};

export type UserNotificationAlertType = {
  isNotificationAlertShowing: Boolean;
  isNotificationsAllowed: Boolean;
};

export type UserTierDetailsType = {
  allowedTransactionGroups?: Array<Object>;
  allowedTransactionRequestTypes?: Array<Object>;
  code?: string;
  scription?: Object;
  id?: string;
  comingMonthlyLimit?: Number;
  outgoingDailyLimit?: Number;
  outgoingMonthlyLimit?: Number;
};

export type UserAddressType = {
  additionalNumber: string;
  addressVerifiedSource: string;
  buildingNumber: string;
  buildingType: string;
  city: string;
  country: string;
  createAddressDate: string;
  district: string;
  isAddressFilled: boolean;
  locationX: number;
  locationY: number;
  postalCode: string;
  region: string;
  shortAddress: string;
  streetName: string;
  unitNumber: string;
  updateAddressDate: string;
};

export type UserConsentType = {
  policyTitle: string;
  policyVersion: string;
  policyURL: string;
  policyId: string;
  purposeId: string;
  consentStatus: string;
  PolicyDate: string;
  PolicyExpiryDate: string;
  ConsentDate: string;
  ConsentExpiryDate: string;
};

export type UserWalletTypes = Array<{
  id?: string;
  type?: WalletTypes;
  tier?: string;
  walletNum?: string;
}>;

export type UserDetailsType = {
  nationality?: string;
  consumerId?: string;
  userId?: string;
  consumerName?: {en: string; ar: string};
  consumerFirstName?: {en: string; ar: string};
  showingNameBasedOnLang?: string;
  showingFirstNameBasedOnLang?: string;
  firstNameAndLastNameBasedOnLang?: string;
  availableBalance?: number;
  walletStatus?: string;
  holdBalance?: number;
  currentBalance?: number;
  consumerStatus?: string;
  poiNumber: string;
  mobile?: string;
  deactivationReasons: {deactivationReason: string; partyId: string}[];
  kycStatus?: string;
  kycDate?: string;
  isKYCValid?: boolean;
  IdValidationStatus?: string;
  IdExpiryStatus?: string;
  allowPromotions?: boolean;
  allowQRCodePaymentBeforeLogin?: boolean;
  showProfilePic?: boolean;
  email?: string;
  incomeRange?: string;
  basicIncomeSource?: string;
  jobTitle?: string;
  employer?: string;
  employmentStatus?: string;
  isIdExpired?: boolean;
  isIdValidated?: boolean;
  jobCategory?: string;
  showName?: boolean;
  status?: string;
  profilePic?: string;
  profilePicPath?: string;
  virtualIBAN?: string;
  occupation?: string;
  preferedLanguage?: string;
  ipAddress?: string;
  isIdAboutToExpire: boolean;
  numberOfDaysBeforeIdExpiry: number;
  isIdRenewalEnabled: boolean;
  seasonId?: {
    seasonId?: string;
    canCreateEdiyah?: string;
  } | null;
  poiExpiryDate?: string;
  poiExpiryDateHijri?: string;
  isTahakookVerified: boolean;
  isPoliticallyRelated?: boolean;
  tierDetails?: {
    id: string;
    code: keyof typeof Util.Constants.TIER_CODES;
    description: {en: string; ar: string};
    incomingMonthlyLimit: number;
    outgoingMonthlyLimit: number;
    allowedTransactionGroups: {
      incomingMonthlyLimit: number;
      outgoingMonthlyLimit: number;
      transactionGroupCode: number;
    }[];
    allowedTransactionRequestTypes: {
      maxTransactionAmountLimit: number;
      minTransactionAmountLimit: number;
      transactionRequestTypeCode: string;
      transactionRequestTypeId: number;
    }[];
    blocks: {
      blockReason:
        | 'ABNORMAL_DEVICE_LOGIN'
        | 'CNFRM_ACTIVATION'
        | 'CNFRM_CHANGE_PASSCODE'
        | 'CNFRM_NEW_DEVICE'
        | 'CUSTOMER_REQUEST'
        | 'FRAUD_BLOCKED_COUNTRY'
        | 'FRAUD_ENABLED_VPN'
        | 'FRAUD_LOGIN'
        | 'FRAUD_TRANSACTION'
        | 'FRAUD_UNCOMMON_LOCATION'
        | 'NOT_RESPONDING_TO_AML'
        | 'SUSPICION'
        | 'TBW'
        | 'USING_BLACKLISTED_IBAN'
        | 'WALLET_SCAM';
      idWiseRequired: boolean;
      partyId: string;
    }[];
  };
  marketPlaceToken?: string;
  digitalCartId?: string;
  digitalMagentoCustomerId?: string;
  foodPickup?: {
    cartId: number;
    branchId: string;
  };
  age?: number;
  ngoToken?: any;
  upgradeConsumerRules?: UpgradeConsumerRulesType;
  dateOfBirth?: string;
  dateOfBirthHijri?: string;
  checkUserStatus?: string;
  source?: string;
  numberOfDaysBeforeKYCExpiry: number;
  isKYCAboutToExpire: boolean;
  gender?: 'MALE' | 'FEMALE';
  nameEn?: any;
  countryOfBirth?: string;
  unverifiedDateOfBirth: string;
  unverifiedDateOfBirthHijri: string;
  isNafathNeeded?: boolean;
  riskFactorCode?: string;
  isEDDSurveyRequired?: boolean;
};

export type IsTabsShowingType = boolean;

export type IsTabsTabstransparentType = boolean;

export type IsMiniDashboardType = boolean;

export type ContactsListType = Array<ContactType>;

export type ContactType = {
  fullName?: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  letterThum: string;
  mobile: string;
  mobileLabel?: string;
  email?: Array<string>;
  img?: string;
  isURPay?: boolean;
  tier?: string;
  avatarName?: string;
};

export type NotificationCounterType = number;

export type ToastType = {
  errorCode?: string;
  message: string;
  status: 'success' | 'danger' | 'warning';
  showInParent?: boolean;
};

export type StoresType = Array<{
  branchId: string;
  branchName: string;
  merchantId: string;
  merchantName: string;
  locationX: number;
  locationY: number;
  logoUrl: string;
  backgroundUrl: string;
  category: string;
  branchBuildingNo: string;
  branchRegionName: string;
  branchCity: string;
  branchStreet: string;
  description: string;
  openTime: string;
  closeTime: string;
  status: string;
  distance: string;
  preparationTime: string;
}>;

export type MarketplaceSelectedTabType = string;
export type SetInternetConnectionStatusType = 'connected' | 'disconnected';

export type OptimizedContactType = any;

export type RatingFNListType = GetRatingFNResType[];

export type PersonaType = any;
export type FoodPickupCartType = {
  grandTotal?: number;
  baseGrandTotal?: number;
  itemsQuantity?: number;
  isCartLoading?: boolean;
  appliedPromo?: boolean;
  subtotal?: number;
  discountAmount?: number;
  promoTxt?: string;
};

export type FoodPickupConfigurationType = {
  customer_arrive_minimum_distance: number;
  customer_arrive_valid_order_statuses: any;
  number_allowed_saved_cars: number;
  customer_maximum_locations: number;
};
export type MarketPlaceCartType = {
  grandTotal: number;
  baseGrandTotal: number;
  itemsQuantity: number;
  isCartLoading: boolean;
};

export type AccountParentVerificationType = {
  activeStep: number;
  numberOfSteps: number;
  phoneNumber: string;
  name: string;
  parentNationalID: string;
  submitting: boolean;
  parentPoiType?: string;
  isARB: boolean;
};

export type SendGiftType = 'Store' | 'Cash';
export type SendStoreGiftType = {
  enteredFromNormalStore: boolean;
  storCartSyncedToGift: boolean;
};
export type InternetConnectionStatusType = any;
export type OptimizedContacts = any;

export type ReducerTypes = {
  DMPSplitCart: DMPSplitCartType;
  DMPGifts: DMPGiftsType;
  UserLocation: UserLocationType;
  OptimizedContacts: OptimizedContacts;
  UserWallets: UserWalletTypes;
  UserAddress: UserAddressType;
  UserConsents: UserConsentType;
  UserDetails: UserDetailsType;
  LoginProcessStatues: LoginProcessDataType;
  LoginStatus: LoginStatusType;
  ContactsList: ContactsListType;
  ShowComingSoon: ShowComingSoonType;
  IsTabsShowing: IsTabsShowingType;
  IsTabsTabstransparent: IsTabsTabstransparentType;
  IsMiniDashboard: IsMiniDashboardType;
  Toast: ToastType;
  NotificationsCounter: NotificationCounterType;
  InternetConnectionStatus: InternetConnectionStatusType;
  marketplaceSelectedTab: MarketplaceSelectedTabType;
  IsCartShowing: boolean;
  OptimizedContact: OptimizedContactType;
  RatingFNList: RatingFNListType;
  Persona: PersonaType;
  Theme: ThemeType;
  FoodPickupCart: FoodPickupCartType;
  MarketPlaceCart: MarketPlaceCartType;
  FoodPickupConfiguration: FoodPickupConfigurationType;
  IsRateUsShowing: boolean;
  Rules: UpgradeConsumerRulesType | null;
  AccountParentVerification: AccountParentVerificationType;
  SendGift: SendGiftType;
  sendStoreGift: SendStoreGiftType;
  GiftContact: any;
  FamilyDetails?: FamilyProfileDetailsInquiryResType;
  UserTierDetails: UserTierDetailsType;
  FamilyPermissions: FamilyPermissionsType;
};

export type FamilyPermissionsType = {
  BANK_TOP_UP: boolean;
  BANK_TOP_UP_details: {
    enabled: boolean;
    isEnabled: boolean;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
    outgoingWeeklyLimit: number;
    transactionGroupCode: string;
  };
  CARD_SPENDING: boolean;
  CARD_SPENDING_details: {
    enabled: boolean;
    isEnabled: boolean;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
    outgoingWeeklyLimit: number;
    transactionGroupCode: string;
  };
  MARKETPLACE: boolean;
  MARKETPLACE_details: {
    enabled: boolean;
    isEnabled: boolean;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
    outgoingWeeklyLimit: number;
    transactionGroupCode: string;
  };
  CARD_TOP_UP: boolean;
  CARD_TOP_UP_details: {
    enabled: boolean;
    isEnabled: boolean;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
    outgoingWeeklyLimit: number;
    transactionGroupCode: string;
  };
  ISSUE_CARD: boolean;
  ISSUE_CARD_details: {
    enabled: boolean;
    isEnabled: boolean;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
    outgoingWeeklyLimit: number;
    transactionGroupCode: string;
  };
  LOYALTY_TOP_UP: boolean;
  LOYALTY_TOP_UP_details: {
    enabled: boolean;
    isEnabled: boolean;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
    outgoingWeeklyLimit: number;
    transactionGroupCode: string;
  };
  MONEY_GRAM_TRANSFER: boolean;
  MONEY_GRAM_TRANSFER_details: {
    enabled: boolean;
    isEnabled: boolean;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
    outgoingWeeklyLimit: number;
    transactionGroupCode: string;
  };
  SPENDING: boolean;
  SPENDING_details: {
    enabled: boolean;
    isEnabled: boolean;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
    outgoingWeeklyLimit: number;
    transactionGroupCode: string;
  };
  TOP_UP: boolean;
  TOP_UP_details: {
    enabled: boolean;
    isEnabled: boolean;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
    outgoingWeeklyLimit: number;
    transactionGroupCode: string;
  };
  TRANSFER: boolean;
  TRANSFER_details: {
    enabled: boolean;
    isEnabled: boolean;
    outgoingDailyLimit: number;
    outgoingMonthlyLimit: number;
    outgoingWeeklyLimit: number;
    transactionGroupCode: string;
  };
};

export type SaveLoggedInUserInLocalStorageType = {
  consumerId: string;
  deviceToken?: string;
  isLoggedIn?: boolean;
  mobile?: string | number | null;
  poiNumber: string;
  profilePic: string;
  refreshDeviceToken?: string;
  refreshSecurityToken?: string;
  securityToken?: string;
  userName: {en: string; ar: string};
  walletId: string;
};

export type LoginResponseType = {
  body?: {
    consumerId?: string;
    wallets?: Array<{id?: string; tier?: string}>;
    mobileNumber?: string;
    securityToken?: string;
    refreshSecurityToken?: string;
    dateOfBirth: string;
    dateOfBirthHijri: string;
    unverifiedDateOfBirth: string;
    unverifiedDateOfBirthHijri: string;
    isEDDSurveyRequired?: boolean;
  };
} | null;

export type DMPSplitCartType = {
  cartTotalItems: number;
  cartId: number;
};

export type DMPGiftsType = {
  hasUnopenedDMPGifts: boolean;
  giftMode: GiftModeType;
};

export type savedCards = {
  body?: {};
} | null;
export type TakafulUploadVehicleImages = Array<{
  frontSide: string;
  leftSide: string;
  rearSide: string;
  rightSide: string;
}> | null;
