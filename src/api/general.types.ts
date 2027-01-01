// @flow
import type {APIResponseType} from '../util/types';

export interface GeneralInterface {
  consumerContactsFilter(
    req: ConsumerContactsFilterReqType
  ): Promise<{body: ConsumerContactsFilterResType} & APIResponseType>;

  getPromotionsList(
    req: GetPromotionsListReqType
  ): Promise<{body: GetPromotionsListResType} & APIResponseType>;

  getFirebaseEGiftCards(
    req: GetFirebaseEGiftCardsReqType
  ): Promise<{body: GetFirebaseEGiftCardsResType} & APIResponseType>;

  getList(
    req: GetListReqType
  ): Promise<{body: GetListResType} & APIResponseType>;

  updateProfileImg(
    req: UpdateProfileImgReqType
  ): Promise<{body: UpdateProfileImgResType} & APIResponseType>;

  getBanksList(
    req: GetBanksListReqType
  ): Promise<{body: GetBanksListResType} & APIResponseType>;

  addToApplePay(
    req: AddToApplePayReqType
  ): Promise<{body: AddToApplePayResType} & APIResponseType>;

  consumerFrequentContactsDetailsInquir(
    req: ConsumerFrequentContactsDetailsInquirReqType
  ): Promise<
    {body: ConsumerFrequentContactsDetailsInquirResType} & APIResponseType
  >;

  getConsumerOccupation(req: {walletOccupation: string}): Promise<any>;

  getWeather(
    req: GetWeatherReqType
  ): Promise<{body: GetWeatherResType} & APIResponseType>;

  applicationVersionValidation(
    req: ApplicationVersionValidationReqType
  ): Promise<{body: ApplicationVersionValidationResType} & APIResponseType>;

  getConsumersChatProfiles(
    req: GetConsumersChatProfilesReqType
  ): Promise<{body: GetConsumersChatProfilesResType} & APIResponseType>;

  getTermsAndConditions(req: any): Promise<any>;
  sendChatNotification(
    req: SendChatNotificationReqType
  ): Promise<{body: SendChatNotificationResType} & APIResponseType>;
  getAppURL(req: any): Promise<any>;
  getSplashScreen(req: any): Promise<GetSplashScreenResType>;
  getRatingFN(req: any): Promise<GetRatingFNResType>;
  deleteProfileImage(
    req: DeleteProfileImageReqType
  ): Promise<DeleteProfileImageResType>;

  consumerContactsFilter2(
    req: ConsumerContactsFilterReqType
  ): Promise<{body: ConsumerContactsFilter2ResType} & APIResponseType>;
  getLOVs(req: GetLOVsReqType): Promise<GetLOVsResType>;
}

export type GetPromotionsListReqType = {};

export type GetPromotionsListResType = any;

export type GetFirebaseEGiftCardsReqType = {};

export type GetFirebaseEGiftCardsResType = any;

export type UpdateProfileImgReqType = {
  formData: any;
};

export type UpdateProfileImgResType = {};

export type LOVReqType = {
  att1?: string;
  att2?: string;
  att3?: string;
  att4?: string;
  itemCode?: string;
  type: string;
};
export type LOVResType = {
  att1?: string;
  att2?: string;
  att3?: string;
  att4?: string;
  code: string;
  nameEn: string;
  nameAr: string;
}[];

export type GetBanksListReqType = {};
export type GetBanksListResType = {
  IBANprefix: string;
  code: string;
  id: string;
  nameAr: string;
  nameEn: string;
}[];

export type ConsumerContactsFilterReqType = {
  mobileContacts: string[];
};
export type ConsumerContactsFilterResType = {
  activeMobileContacts: string[];
};

export type ConsumerContactsFilter2ResType = {
  activeMobileContacts: Array<{
    mobileNumber: string;
    productTierCode: string;
  }>;
};

export type AddToApplePayReqType = {
  nonce: string;
  nonceSignature: string;
  apexCertificates: string[];
  networkName: string;
  vpan: string;
  productType?: string;
};

export type AddToApplePayResType = {
  encryptedPassData: string;
  wrappedKey: string;
  ephemeralPublicKey: string;
  activationCode: string;
};

export type ConsumerFrequentContactsDetailsInquirReqType = {
  walletId: string;
};

export type ConsumerFrequentContactsDetailsInquirResType = {
  contacts: {
    count: number;
    otherPartyId: string;
    otherWalletId: number;
    otherWalletNameAr: string;
    otherWalletNameEn: string;
    profilePicture: string;
    mobile: string;
  }[];
};
export type GetListReqType = {
  id: string;
};

export type GetListResType = {
  label: string;
  value: string;
}[];
export type ExecuteAMLTransactionCheckReqType = {
  amlTransactionCheckId: string;
  transactionType: string;
  sendAmount: number;
  sendCurrency: string;
  counterCountry: string;
  senderInfo: {
    walletNumber: string;
  };
  receiverInfo: {
    benificaryId: string;
    nickname: string;
    firstNameMG: string;
    lastNameMG: string;
    type: string;
    nameInLocalTransfer: string;
    fatherName: string;
    grandFatherName: string;
    mobileNumber: string;
    country: string;
    currency: string;
    iban: string;
    bankCode: string;
    branchCode: string;
    address: string;
    city: string;
    dateOfBirth: string;
    countryOfBirth: string;
    citizenship: string;
    purposeOfTransaction: string;
    idType: string;
    idNumber: string;
    idIssuanceCountry: string;
    occupation: string;
    intendedUse: string;
    fieldValues: string;
  };
};
export type ExecuteAMLTransactionCheckResType = {};

export type GetWeatherReqType = {
  city: string;
  secret: string;
  lang: string;
  unit: string;
};

export type GetWeatherResType = {};

export type ApplicationVersionValidationReqType = {
  appId: string;
  appOS: string;
  version: string;
};

export type ApplicationVersionValidationResType = {
  forceUpdate: boolean;
  latestVersion: string;
};

export type GetConsumersChatProfilesReqType = {
  idList: string;
};

export type GetConsumersChatProfilesResType = {
  getConsumersChatprofilesAPIResponse: {
    arabicName: string;
    englishName: string;
    id: string;
    logoUrl: string;
    mobile: string;
    preferedLanguage: string;
  }[];
};

export type SendChatNotificationReqType = {
  senderPartyId: string;
  receiverPartyId: string;
  senderMobile: string;
  receiverMobile: string;
  senderName: string;
  receiverName: string;
  messageHeaderEnglish: string;
  messageHeaderArabic: string;
  messageContent: string;
  numberOfMessages: string;
};

export type SendChatNotificationResType = {};

export type GetSplashScreenResType = {
  splashScreenImage: string;
};

export type GetRatingFNReqType = {};
export type GetRatingFNResType = {
  functionID: string;
  duration: number;
};
export type DeleteProfileImageResType = {};
export type DeleteProfileImageReqType = {
  name: string;
};

export type GetLOVsReqType = {
  listID: string;
  _limit?: number;
};
export type GetLOVsResType = {};
