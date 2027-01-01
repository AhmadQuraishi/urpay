import {ReactNode} from 'react';
import type {ContactsListType} from 'urpay/redux/types';

export interface FunctionsInterface {
  //used to unsubscribe from fcm notifications. this will be set after we call ReadNotificationMessages
  notificationHandler: Object;
  navigation: Object;

  setNavigation(nav: any): any;

  FontSize(size: number): number;

  GetDeviceDimensions(): {width: number; height: number};

  isSpecialPriceValid(fromDate: string, toDate: string): boolean;

  calculatePrice(
    specialFromDate: string,
    specialToDate: string,
    specialPriceStr: string,
    priceStr: string
  ): {price: number; specialPrice: number};

  HexToRgb(hex: string): string | null;

  MoneyFormat(
    amount: number,
    decimalCount?: number,
    decimal?: string,
    thousands?: string
  ): string;

  GetIDType(ID: string): IDTypeTyps;

  BioAuthentication(
    options: any
  ): Promise<{username: string; password: string} | null>;

  GetValue(value?: string): string;

  IsDeviceSupportBio(): boolean;

  IsFaceIdSupported(): boolean;

  EnabledBio(username: string, password: string): Promise<any>;

  ResetBio(): Promise<any>;

  GenerateRandomKey(length: number): {key: string; base64Key: string};

  Base64Converter(value: string): string;

  Logging(text: string, type: 'log' | 'info' | 'error'): void;

  HashPassword(password: string): Promise<string>;

  DecryptCardInformation(encryptedInfo: string, key: string): string;

  AESEncryption(text: string, key: string): string;

  cryptoDecryption(decryptInfo: string): string;

  RSAEncryption(text: string, action: 'cardsEncryption'): Promise<string>;

  GetHijriYearFromGregorian(gregorianDate: number | string): number;

  GetMothsList(): Array<{label: string; value: number}>;

  GetDaysList(): Array<{label: string; value: number}>;

  GetYearsList(
    type: 'gregorian' | 'hijri',
    length: number
  ): Array<{label: string; value: number}>;

  Alert(
    header: string,
    message: string,
    id: string | number,
    successButtText: string,
    failureButtText: string,
    action: (id: string, isSuccess: boolean) => void
  ): void;

  ValidateSaudiID(id: string, isLogin: boolean): 1 | 2 | 4 | -1;

  ValidateMobile(number?: number, country?: string): boolean;

  DateTimeFormat(
    date: string,
    withTime: boolean,
    isRelative: boolean,
    lng: 'en' | 'ar'
  ): string;

  GetCreditCardType(card: string): string;

  CalculateFees(data: {
    category: string;
    txnAmt: number;
    percentage?: number;
    feeAmt: number;
    vatAmt: number;
  }): {total: number; fee: number};

  GenerateQRCodeDATA(QRData: QRType): string;

  GetDataFromQR(QR: string): QRType;

  SetApplePayPaymentDetails(data: {
    id: string;
    totalLabel: string;
    totalAmt: string;
    itemsList: {label: string; value: string}[];
  }): {
    show: () => Promise<{details: {paymentToken: string}}>;
    abort: () => void;
  };

  MoneyFormatRemove(amount: string): string;

  // GetLanguageDirection(lang: string): 'rtl' | 'ltr';

  GetVariableTranslation(value: {ar: any; en: any}): any;

  ChangeLanguage(lang: string): void;

  FormatDateRelativeToToday(date: string): string;

  FormatDateRelativeToToday2(date: string): string;

  SortSectionListOnTitle(
    currentList: {title: string; data: Object[]}[],
    newList: {title: string; data: Object[]}[]
  ): {title: string; data: Object[]}[];

  GetTxnType(type: string): string;

  CreditCardTransactionType(type: number): string;

  GetCharsFromString(string: string, boolean: boolean): string;

  getPendingDetails(item: Object): any;

  getCashbackDetails(item: Object): any;

  GetTransactionListData(txnData: any): {
    id: string;
    title: string;
    subTitle: string;
    logoType: 'text' | 'icon' | 'img';
    icon: {icon: string; bg: string; color: string};
    amount: string;
    currency: string;
    type: string;
    dateTime: string;
  };

  GetTransactionDetailsData(txnData: any): Array<TransactionDetailsType>;

  getAllowedCountries(val: Object): any;

  SearchContactsList(ContactsListType, string): ContactsListType;

  CheckContactsPermission(askForPermission: boolean): Promise<boolean>;

  Share(message: string): void;

  RenderCardTypeIcon(
    cardNum: string,
    size: number,
    fill?: string,
    cardType?: string
  ): ReactNode;

  IsIOS(): boolean;

  IsArabic(): boolean;

  MoneyGramLabeling(deliveryOption: string, deliveryOptionName: string): string;

  ShakeAnimation(animationVar: any): void;

  GetProfileImageURI(
    imgName: string,
    size: 'small' | 'medium',
    isBase64: boolean
  ): string;

  GetNameBgColor(name: string): string;

  GetNameLightBgColor(name: string): string;

  GetCardStatus(status: string): string;

  ColorCode(cardStatus: string): string;

  ShareImage: (
    title: string,
    fileUrl: string,
    description?: string,
    message?: string
  ) => void;

  /**
   * second aprameter will tell if first time or not
   * @param askForPermission
   * @constructor
   */
  CheckNotificationPermission(
    askForPermission: boolean
  ): Promise<{enabled: boolean; isFirstTime: boolean}>;

  //function will return the unsubscribe function
  ReadNotificationMessages(): Promise<any>;

  ReadBackgroundNotificationMessages(): Promise<any>;

  PushNotificationNavigation(payload: any): any;

  PushNotificationGetIdFromPayload(action: string, payload: Object): string;

  ValidIBAN(iban: string): boolean;

  ValidURPayCard(cardValue: string): boolean;

  LayoutAnimation(animationType: 'easeInEaseOut' | 'spring'): void;

  SendWhatsappMessage(phone: string, message: string): void;

  PasscodeValidation(passcode: string): boolean;

  GetCurrencyFlag(currency: string): string;

  AddToAppleWallet(
    name: string,
    cardSuffix: string,
    withExecute: boolean,
    callback: (result: {
      nonce: string;
      nonceSignature: string;
      certificates: string[];
    }) => void
  ): void;

  ChatConvertTime(time: string): string;

  MagentoSearchParser(
    search: {fieldName: string; condition?: string; value: string}[]
  ): void;

  CreditCardTransactionType(type: string): any;

  CardManageAction(reason: number): number;

  HandleChangingAmount(value: string, prev: string): string;

  HandleEmailChanging(value: string): boolean;

  TierValidator(action: () => void): void;

  ShareTransaction(msgObject: {
    type: string;
    amount: number;
    name: any;
    date: string;
    reference: string;
    beneficiaryName: string;
    ibanNumber: string;
  }): string;

  ConvertDigitsToArabic(value: string): string;

  ConvertArabicNumberToEnglish(value: string): string;

  profileImageBase64(imagePath: string, strapiToken: string): Promise<string>;

  getMerchantDistance(lat: any, long: any): Promise<string>;

  IsItemEntitled(type: any): any;

  MccIcons(mccCode: any): any;

  RatingPopup(): Promise<boolean>;

  getMerchantDistance(lat: any, long: any): Promise<string>;

  getTimeOfDay(): 0 | 1 | 2;

  cacheThemeImages(theme: Object, strapiToken: string): Promise<void>;

  InitNfc(): Promise<any>;

  ReadNdef(): Promise<string>;

  IsFeatureDisabled(type: any): any;

  dateDifference(expiryDate: any): any;

  fetchRemoteConfig(): void;

  refreshConfig(): void;

  getRemoteValue(key: string): any;

  returnSplitExpenseDisplayedContactNumber(
    mobile: string,
    alternativeName: string
  ): string;

  GetDeliveryOptionLabelValue(
    countryCode: string,
    deliveryOption: string,
    mto?: string
  ): string;

  EncodeToBase64(file: Object): Object;

  formatPhoneNumberWithDashes(number: string): string;

  generateUniqTestId(pageId: string, otherVal: string): string;

  SanitizeNumberInput(input: string): string;

  getStrapiList(listID: string): Array<any>;

  removeSpacesfromString(val: string): string;
}

export type WalletTypes = 'C' | 'M';

export type APIHeaderType = {
  xIdentityToken?: string;
  Authorization?: string;
  strapiToken?: string;
  Accept?: string;
  sessionId?: string;
  deviceToken?: string;
  lang?: 'EN' | 'AR';
  devPlatform?: 'Android' | 'IOS';
  appVersion?: number | string;
  lat?: any;
  long?: any;
  fpLat?: any;
  fpLong?: any;
  securityToken?: string;
  refreshSecurityToken?: string;
  otpToken?: string;
  principleId?: string;
  principleType?: string;
  cardsToken?: string;
  cardEncryption?: string;
  moneygramSignature?: string;
  xPrivilegeToken?: string;
  xIBMClientId?: string;
  xAmlSecurityToken?: string;
  xVerificationToken?: string;
  ipAddress?: string;
  foodPickupSignature?: string;
  NFCActiveToken?: string;
  NFCActionType?: string;
  xRequestId?: string;
  notificationEnabled?: boolean;
  accessChannel?: string;
  branchCode?: string;
  ucardToken?: string;
  ATMQRToken?: string;
  customerRole?: 'sender' | 'receiver';
  XDeliveryLat?: string;
  XDeliveryLon?: string;
  payloadSignature?: string;
  xPaymentSignature?: string;
  ['Content-Type']?: string;
  xConsentToken?: string;
};

export type StrapiAPIHeaderType = {
  strapi_Token: string;
};
export type IDTypeTyps = string;

export type APIResponseHeaderType = {
  NFCActiveToken?: string;
  NFCActionType?: string;
  accessChannel?: string;
  branchCode?: string;
  cardEncryption?: string;
  cardsToken?: string;
  deviceToken?: string;
  forceUpdate?: boolean;
  moneygramSignature?: string;
  otpToken?: string;
  principleId?: string;
  principleType?: string;
  refreshDeviceToken?: string;
  refreshSecurityToken?: string;
  securityToken?: string;
  sessionId?: string;
  ucardToken?: string;
  xAmlSecurityToken?: string;
  xIdentityToken?: string;
  xPrivilegeToken?: string;
  xVerificationToken?: string;
  ATMQRToken?: string;
  SadadScheduleSignatureToken?: string;
  xConsentToken?: string;
  xPaymentSignature?: string;
};

export type APIResponseType = {
  withError: boolean;
  errorCode?: string;
  body: null | any;
  requestId?: string;
};

export type ResponseWrapper<T> = {
  withError: boolean;
  errorCode?: string;
  body?: T;
  header?: Record<string, string>;
};

export type APIResponseStructureType = {
  body: Object;
  header: Object;
  http_header: APIResponseHeaderType;
};

export type QRType = {
  to: 'merchant' | 'consumer';
  dynamic: boolean;
  masterCard?: string;
  visa?: string;
  unionPay?: string;
  SAQRid: string;
  ver: string;
  InstanceID: string;
  CategoryCode: string;
  transAmount?: number | string;
  fixedFee?: number | string;
  percentFee?: number | string;
  merchantName: string;
  merchantCity: string;
  postalCode?: number | string;
  arName?: string;
  arCity?: string;
  billNo?: string;
  mobileNo?: string;
  storeLabel?: string;
  loyeltyNo?: string;
  RefNo?: string;
  CustomerLabel?: string;
  TerminalLabel?: string;
  tranVATamount?: string | number;
  purposeOfTrans?: string;
  MerchantTaxID: string;
  MerchantChannel: string;
  additionalConsumerDataReq: string;
};

export type CreditCardDetailsType = {
  cardHolderName?: string;
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
  saveCard?: string; //boolean but will be as string
  nickname?: string;
  isFav: string; //boolean but will be as string
  savedCardInfo?: {
    maskedCardNumber: string;
    cardAlias: string;
    cardId: string;
    cvv2: string;
  };
  isSavedCard?: boolean;
};

export type ThemeColorsType = {
  primary_color_1: string;
  primary_color_2: string;
  primary_color_3: string;
  primary_color_4: string;
  secondary_color_1: string;
  secondary_color_2: string;
  secondary_color_3: string;
  secondary_color_4: string;
  secondary_color_5: string;
  secondary_color_6: string;
  secondary_color_7: string;
  secondary_color_8: string;

  supporting_color_1: string;
  supporting_color_2: string;
  supporting_color_3: string;
  supporting_color_4: string;
  supporting_color_5: string;

  base_color_1: string;
  base_color_2: string;
  base_color_3: string;
  base_color_4: string;
  base_color_5: string;
  base_color_6: string;
  base_color_7: string;
  base_color_8: string;
  base_color_9: string;
  base_color_10: string;

  indication_color_1: string;
  indication_color_2: string;
  indication_color_3: string;
  indication_color_4: string;

  body_bg_color_1: string;
  body_bg_color_2: string;
  body_bg_color_3: string;
  body_bg_color_4: string;
  body_bg_color_5: string;
  body_bg_color_6: string;
  body_bg_color_7: string;
  body_bg_color_8: string;

  gradient_color_1: [string, string];
  gradient_color_2: [string, string];
  gradient_color_3: [string, string];
  gradient_color_4: [string, string];
  gradient_color_5: [string, string];
  gradient_color_6: [string, string];
};

export type ThemeType = ThemeColorsType & {
  id?: string;
  version?: number;
  header: {
    id: string;
    bgImage: Object;
    getBase64: () => Promise<string>;
    bgColor: string;
    barColor: string;
  };
  splash: {
    id: string;
    bgImage: Object;
    getBase64: () => Promise<string>;
    bgColor: string;
    barColor: string;
    title_ar: string;
    title_en: string;
    title_ur: string;
    title_tl: string;
    title_bn: string;
    title_hi: string;
    subTitle_ar: string;
    subTitle_en: string;
    subTitle_ur: string;
    subTitle_tl: string;
    subTitle_bn: string;
    subTitle_hi: string;
  };
  input_border_color: string;
  disabled_opacity: number;
  header_height: number;
  modalHeight: number;
  dashboard_header_height: number;
  inputHeight: number;
  page_padding: number;
  card_border_radius: number;
  tabs_height: number;
  disabledStyle: {
    opacity: number;
    elevation: number;
  };
  shadow: (size?: number) => {
    shadowColor: string;
    shadowOffset: {
      width: number;
      height: number;
    };
    shadowOpacity: number;
    shadowRadius: number;
    elevation: number;
  };
};

export type TransactionContainerType = Array<{
  key1: string;
  value1: string;
}>;

export type TransactionDetailsType = {
  id: string;
  topContainer: TransactionContainerType;
  bottomContainer: TransactionContainerType;
  actionsList: Array<string>;
  invoiceData: {
    vat: number;
    total: number;
    fees: number;
    originalValue: number;
    currency: string;
    timeStamp: string;
    transactionType: string;
    sharedMessage: (name: string) => string;
  };
};

export type URLType = {
  base: string;
  path: string;
};

export type GetQueryDataTypes = {
  URL: URLType;
  apiURL: {type: string};
  header: any;
  params: any;
  config: any;
  options: any;
};
