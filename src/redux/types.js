// @flow

import type {WalletTypes} from '../util/types';
import type {GetRatingFNResType} from '../api/general.types';
import type {UpgradeConsumerRulesType} from '../api/consumerMng.types';
import {Util} from '../util';

export type LoginProcessDataType = {
  mobile?: string,
  poiNumber?: string,
  otp?: string,
  otpRef?: string,
  otpToken?: string,
  passcode?: string,
  absherOTPEcho?: string,
  absherOTPRef?: string,
  arbOTPEcho?: string,
  arbOTPRef?: string,
  deviceId: string,
  securityToken?: string,
  refreshSecurityToken?: string,
  isChangeMobile: boolean,
  isChangeMobileRequireVerification: boolean,
  isDefault: boolean,
  requiredFields?: Array<string>,
  otpPurpose?: string,
  isRegistered: boolean,
  profileChangeMobile: boolean,
  showPasscode?: boolean, //this will be used when the user clicks on logout & it will be cleared after reaching to passcode
  strapiToken: {
    content: string,
    iv: string,
  },
  firebaseToken: string,
  allowedGetContacts: boolean,
  isIdValidated: boolean,
  referrerId: string,
  dateOfBirth?: string,
  isHijri?: boolean,
  isKid?: boolean,
};

export type ShowComingSoonType = boolean;

export type LoginStatusType =
  | null
  | LOGIN_STATUS.USER_LOGGED_IN
  | LOGIN_STATUS.DEVICE_NOT_REGISTERED
  | LOGIN_STATUS.DEVICE_LOGGED_IN;

export type UserDetailsType = {
  consumerId?: string,
  userId?: string,
  isNotificationsAllowed?: boolean,
  isNotificationAlertShowing: boolean,
  consumerName?: {en: string, ar: string},
  consumerFirstName?: {en: string, ar: string},
  showingNameBasedOnLang?: string,
  showingFirstNameBasedOnLang?: string,
  firstNameAndLastNameBasedOnLang?: string,
  availableBalance?: number,
  holdBalance?: number,
  currentBalance?: number,
  consumerStatus?: string,
  poiNumber: string,
  mobile?: string,
  wallets: {id: string, type: WalletTypes, tier: string, walletNum: string}[],
  deactivationReasons: {deactivationReason: string, partyId: string}[],
  kycStatus?: string,
  kycDate?: string,
  isKYCValid?: boolean,
  IdValidationStatus?: string,
  IdExpiryStatus?: string,
  allowPromotions?: boolean,
  allowQRCodePaymentBeforeLogin?: boolean,
  showProfilePic?: boolean,
  email?: string,
  incomeRange?: string,
  basicIncomeSource?: string,
  jobTitle?: string,
  employer?: string,
  employmentStatus?: string,
  isIdExpired?: boolean,
  isIdValidated?: boolean,
  jobCategory?: string,
  showName?: boolean,
  status?: string,
  profilePic?: string,
  profilePicPath?: string,
  virtualIBAN?: string,
  occupation?: string,
  preferedLanguage?: string,
  lat: string,
  long: string,
  ipAddress: string,
  isOccasion: boolean,
  isIdAboutToExpire: boolean,
  numberOfDaysBeforeIdExpiry: number,
  isIdRenewalEnabled: boolean,
  seasonId: string,
  isTahakookVerified: boolean,
  isPoliticallyRelated: boolean,
  address: {
    additionalNumber: string,
    buildingNumber: string,
    buildingType: string,
    city: string,
    country: string,
    createAddressDate: string,
    district: string,
    isAddressFilled: boolean,
    locationX: string,
    locationY: string,
    postalCode: string,
    region: string,
    shortAddress: string,
    streetName: string,
    unitNumber: string,
    updateAddressDate: string,
  },
  tierDetails: {
    id: string,
    code: $Values<typeof Util.Constants.TIER_CODES>,
    description: {en: string, ar: string},
    incomingMonthlyLimit: number,
    outgoingMonthlyLimit: number,
    maxBalance: number,
    allowedTransactionGroups: {
      incomingMonthlyLimit: number,
      outgoingMonthlyLimit: number,
      transactionGroupCode: number,
    }[],
    allowedTransactionRequestTypes: {
      maxTransactionAmountLimit: number,
      minTransactionAmountLimit: number,
      transactionRequestTypeCode: string,
      transactionRequestTypeId: number,
    }[],
  },
  marketPlaceToken?: string,
  digitalCartId?: string,
  digitalMagentoCustomerId: string,
  foodPickup: {
    cartId: number,
    branchId: string,
  },
  age: number,
  ngoToken?: any,
  upgradeConsumerRules?: UpgradeConsumerRulesType,
  dateOfBirth?: string,
  showBalance?: boolean,
  isNafathNeeded?: boolean,
  riskFactorCode?: string,
  isEDDSurveyRequired?: boolean,
};

export type IsTabsShowingType = boolean;

export type IsTabsTabstransparentType = boolean;

export type IsMiniDashboardType = boolean;

export type ContactsListType = Array<ContactType>;

export type IntContactsListType = Array<ContactType>;

export type ContactType = {
  fullName: string,
  firstName: string,
  middleName?: string,
  lastName?: string,
  letterThum: string,
  mobile: string,
  mobileLabel: string,
  email: Array<string>,
  img: string,
  isURPay?: boolean,
  tier?: string,
};

export type NotificationCounterType = number;

export type ToastType = {
  message: string,
  status: 'success' | 'danger' | 'warning',
};
export type CardsFlowType = {
  vPan?: string,
  oldPinCode?: string,
  newPinCode?: string,
};
export type xListVpanTokenType = {
  xListToken?: string,
};
export type StoresType = Array<{
  branchId: string,
  branchName: string,
  merchantId: string,
  merchantName: string,
  locationX: number,
  locationY: number,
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
  status: string,
  distance: string,
  preparationTime: string,
}>;

export type MarketplaceSelectedTabType = string;
export type SetInternetConnectionStatusType = 'connected' | 'disconnected';

export type OptimizedContactType = any;

export type RatingFNListType = GetRatingFNResType[];

export type PersonaType = any;
export type FoodPickupCartType = {
  grandTotal: number,
  baseGrandTotal: number,
  itemsQuantity: number,
  isCartLoading: boolean,
  appliedPromo: boolean,
  subtotal: number,
  discountAmount: number,
  promoTxt: string,
};

export type FoodPickupConfigurationType = {
  customer_arrive_minimum_distance: number,
  customer_arrive_valid_order_statuses: any,
  number_allowed_saved_cars: number,
  customer_maximum_locations: number,
};
export type MarketPlaceCartType = {
  grandTotal: number,
  baseGrandTotal: number,
  itemsQuantity: number,
  isCartLoading: boolean,
};

export type AccountParentVerificationType = {
  activeStep: number,
  numberOfSteps: number,
  phoneNumber: string,
  name: string,
  parentNationalID: string,
  submitting: boolean,
  parentPoiType?: string,
  isARB: boolean,
};

export type ActiveStackKeys = PRV_Routes.TAKAFUL.TAKAFUL;

export type ActiveStacksType = {
  [ActiveStackKeys]: boolean | string,
};

export type SendGiftType = any;
