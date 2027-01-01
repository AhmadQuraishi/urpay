// @flow
import type {APIResponseType, WalletTypes} from '../util/types';

export interface ConsumerMngInterface {
  getYakeenEligibility(
    req: GetYakeenEligibilityReqType
  ): Promise<{body: GetYakeenEligibilityResType} & APIResponseType>;

  updateYakeenUserInformation(
    req: UpdateYakeenUserInformationReqType
  ): Promise<{body: UpdateYakeenUserInformationResType} & APIResponseType>;

  getConsumerDetails(
    req: GetConsumerDetailsReqType
  ): Promise<{body: GetConsumerDetailsResType} & APIResponseType>;

  getConsumerProfileDisplayDetails(
    req: GetConsumerProfileDisplayDetailsReqType
  ): Promise<{body: GetConsumerProfileDisplayDetailsResType} & APIResponseType>;

  executeConsumerIdRenewal(
    req: GetConsumerIdRenewalReqType
  ): Promise<{body: GetConsumerIdRenewalResType} & APIResponseType>;

  updateProfileSettings(
    req: UpdateProfileDetailsReqType
  ): Promise<{body: UpdateProfileDetailsResType} & APIResponseType>;

  getWalletConsumedLimit(
    req: GetWalletConsumedLimitReqType
  ): Promise<{body: GetWalletConsumedLimitResType} & APIResponseType>;

  AddressUpdate(
    req: AddressUpdateReqType
  ): Promise<{body: AddressUpdateResType} & APIResponseType>;

  upgradeConsumerRules(
    req: any
  ): Promise<{body: UpgradeConsumerRulesType} & APIResponseType>;

  updateConsumerMobileTahaqoq(
    req: UpdateConsumerMobileTahaqoqReqType
  ): Promise<{body: UpdateConsumerMobileTahaqoqResType} & APIResponseType>;
}

export type GetConsumerDetailsReqType = {
  consumerId?: string,
  calculatePendingRequests?: boolean,
  invalidateCache?: boolean,
  timestamp?: number,
};

export type GetConsumerDetailsResType = {
  consumerId: string | number,
  allowPromotions: boolean,
  allowQRCodePaymentBeforeLogin: boolean,
  showProfilePic: boolean,
  email: string,
  incomeRange: string,
  basicIncomeSource: string,
  employer: string,
  jobTitle: string,
  employmentStatus: string,
  isIdExpired: boolean,
  isIdValidated: boolean,
  dateOfBirth: string,
  dateOfBirthHijri: string,
  preferedLanguage?: string,
  jobCategory: string,
  kycDate: string,
  mobile: string,
  poiNumber: string,
  isTahakookVerified: boolean,
  name: {ar: string, en: string},
  firstName: {ar: string, en: string},
  familyName: {ar: string, en: string},
  isPoliticallyRelated: boolean,
  showName: boolean,
  status: string,
  profilePic: string,
  deactivationReasons: {deactivationReason: string, partyId: string}[],
  wallets: {
    id: number,
    tierId: number,
    type: WalletTypes,
    walletNum: string,
  }[],
  consumerAddress: {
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
  isIdAboutToExpire: boolean,
  numberOfDaysBeforeIdExpiry: number,
  isIdRenewalEnabled: boolean,
  pendingLinkToFamilyRequestsCount: number,
  showBalance: boolean,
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
      | 'WALLET_SCAM',
    idWiseRequired: boolean,
    partyId: string,
  }[],
  checkUserStatus: string,
  numberOfDaysBeforeKYCExpiry: number,
  isKYCAboutToExpire: boolean,
  virtualIBAN: string,
  isNafathNeeded: boolean,
  riskFactorCode: string,
  isEDDSurveyRequired?: boolean,
};

export type GetConsumerProfileDisplayDetailsReqType = {
  mobile?: string,
  walletNum?: string,
};

export type GetConsumerIdRenewalReqType = {
  dateOfBirth?: string,
  familyMemberConsumerId?: string,
};
export type GetConsumerIdRenewalResType = {
  status: string,
  idStatus: string,
  renewalAttemptsCycle: number,
  remainingAttempts: number,
};
export type GetConsumerProfileDisplayDetailsResType = {
  name: {en: string, ar: string},
  img: string,
};

export type GetYakeenEligibilityReqType = {
  updateType: 'ID_EXPIRY' | 'NAME',
};

export type GetYakeenEligibilityResType = {
  isEligible: boolean,
};

export type UpdateYakeenUserInformationReqType = {
  consumerId: string,
  updateType: 'ID_EXPIRY' | 'NAME',
};

export type UpdateYakeenUserInformationResType = {
  fullName?: string,
  fullNameAr?: string,
  idExpirationDate?: string,
};

export type GetNationalAddressControllersInquiryResType = {
  systemParameters: {
    NAT_ADDR_GENERAL_C: 'Y' | 'N',
    NAT_ADDR_DATALAKE_C: 'Y' | 'N',
    NAT_ADDR_SPL_NEOTECK_C: 'Y' | 'N',
  },
};

export type GetNationalAddressControllersTransformed = {
  isGeneralEnabled: boolean,
  isDatalakeEnabled: boolean,
  isNeoteckEnabled: boolean,
};

export type UpdateProfileDetailsReqType = {
  action: 'UPDATE_BALANCE_FLAG' | 'UPDATE_FAVORITES' | 'UPDATE_SETTINGS',
  consumerId: string,
  allowPushNotifications: boolean,
  allowQRPaymentBeforeLogin: boolean,
  profilePicture: string,
  preferredLanguage: string,
  showName: boolean,
  showProfilePicture?: boolean,
  showBalance: boolean,
};
export type UpdateProfileDetailsResType = {};

export type GetWalletConsumedLimitReqType = {
  walletId: string,
  transactionId: string,
  transactionGroupId: string,
};

export type GetWalletConsumedType = {
  incomingMonthlyConsumption: number,
  outgoingMonthlyConsumption: number,
  transactionGroupId: string,
  transactionGroupCode: string,
  outgoingMonthlyLimit: number,
  outgoingDailyLimit: number,
};

export type GetWalletConsumedLimitResType = {
  body: Array<GetWalletConsumedType>,
  totalMonthlyOutgoingConsumption: number,
  totalMonthlyIncomingConsumption: number,
  totalDailyOutgoingConsumption: number,
  totalDailyIncomingConsumption: number,
  totalDailyIncomingRemainingLimit: number,
  totalDailyOutgoingRemainingLimit: number,
  totalMonthlyIncomingRemainingLimit: number,
  totalMonthlyOutgoingRemainingLimit: number,
  maximumBalance?: number,
  minimumBalance?: number,
};

export type AddressUpdateReqType = {
  consumerId: string,
  additionalNumber: string,
  buildingNumber: string,
  buildingType?: string,
  city: string,
  country: string,
  district: string,
  locationX?: number,
  locationY?: number,
  postalCode: number,
  region?: string,
  shortAddress?: string,
  streetName: string,
  unitNumber: string,
  action?: 'MANUAL_UPDATE' | 'VERIFIED_SOURCE_UPDATE',
  verificationSource?: 'ARG' | 'SPL_NEOTEK',
};
export type AddressUpdateResType = {};

export type UpgradeConsumerRulesType = {
  requiresNafath: boolean,
  requiresDigitalIdVerification: boolean,
  isDigitalIdGracePeriodExpired: boolean,
  requiresTahakook: boolean,
  hasPendingLinkToFamilyRequest: boolean,
  isVerifiedByProspect: boolean,
  mobileNumber?: string,
  requiresKYC: boolean,
  kycRequiredReason:
    | 'Dormant'
    | 'DormantUnclaimed'
    | 'KYCExpired'
    | 'KYCNeverFilled'
    | 'KYCAboutToExpire',
  requiresParentVerification: boolean,
  hasPendingMobileChangeRequest: boolean,
  familyLinkPendingRequestCategory:
    | 'URPAY_LINK_TO_FAMILY'
    | 'EXTERNAL_LINK_TO_FAMILY',
};

export type UpdateConsumerMobileTahaqoqReqType = {
  mobileNumber: string,
  poi: POIType,
};

export type POIType = {
  poiNumber: string,
  poiType: 'IQA' | 'NAT' | 'BOR',
};

export type UpgradeConsumerRulesReqType = {
  invalidateCache: boolean,
  unverifiedDateOfBirth: string,
  unverifiedDateOfBirthHijri: string,
};
export type UpdateConsumerMobileTahaqoqResType = {};
