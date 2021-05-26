// @flow

import Constants from './constants';
import {Util} from './index';

export interface FunctionsInterface {
    //used to unsubscribe from fcm notifications. this will be set after we call ReadNotificationMessages
    notificationHandler: Object,
    navigation: Object,

    setNavigation(nav: any): any,

    FontSize(size: number): number;

    GetDeviceDimensions(): { width: number, height: number };

    HexToRgb(hex: string): string | null;

    MoneyFormat(amount: number, decimalCount: number, decimal: string, thousands: string): string | false;

    GetIDType(ID: string): IDTypeTyps;

    BioAuthentication(options: any): Promise<{ username: string, password: string } | null>;

    GetValue(value?: string): string;

    IsDeviceSupportBio(): Promise<boolean>;

    EnabledBio(username: string, password: string): Promise<any>;

    ResetBio(): Promise<any>;

    GenerateRandomKey(length: number): { key: string, base64Key: string };

    Base64Converter(value: string): string;

    Logging(text: string, type: 'log' | 'info' | 'error'): void;

    HashPassword(password: string): Promise<string>;

    DecryptCardInformation(encryptedInfo: string, key: string): string;

    AESEncryption(text: string, key: string): string;

    RSAEncryption(text: string, action: 'cardsEncryption'): Promise<string>;

    GetHijriYearFromGregorian(gregorianDate: number | string): number;

    GetMothsList(): Array<{ label: string, value: number }>;

    GetDaysList(): Array<{ label: string, value: number }>;

    GetYearsList(type: 'gregorian' | 'hijri', length: number): Array<{ label: string, value: number }>;

    Alert(header: string, message: string, id: string | number, successButtText: string, failureButtText: string, action: (id: string, isSuccess: boolean) => void): void;

    ValidateSaudiID(id: string): 1 | 2 | -1;

    ValidateMobile(number: ?number, country: 'SA'): boolean;

    DateTimeFormat(date: string, withTime: boolean, isRelative: boolean, lng: 'en' | 'ar'): string;

    GetCreditCardType(card: string): string;

    CalculateFees(data: { category: string, txnAmt: number, percentage?: number, feeAmt: number, vatAmt: number }): { total: number, fee: number };

    GenerateQRCodeDATA(QRData: QRType): string;

    GetDataFromQR(QR: string): QRType;

    SetApplePayPaymentDetails(data: { id: string, totalLabel: string, totalAmt: string, itemsList: { label: string, value: string }[] }): { show: ()=>Promise<{ details: { paymentToken: string } }>, abort: ()=>void, };

    MoneyFormatRemove(amount: string): string;

    GetLanguageDirection(lang: string): 'rtl' | 'ltr';

    ChangeLanguage(lang: string): void;

    FormatDateRelativeToToday(date: string): string;

    SortSectionListOnTitle(currentList: { title: string, data: Object[] }[], newList: { title: string, data: Object[] }[]): { title: string, data: Object[] }[];

    GetTxnType(type: string): string;

    CreditCardTransactionType(type: number): string;

    GetCharsFromString(string: string): string;

    GetTransactionListData(txnData: any): { id: string, title: string, subTitle: string, logoType: 'text' | 'icon' | 'img', icon: { icon: string, bg: string, color: string }, amount: string, currency: string, type: string, dateTime: string };

    GetTransactionDetailsData(txnData: any): {
        topContainer: { key1: string, value1: string, key2: string, value2: string }[],
        bottomContainer: { key1: string, value1: string, key2: string, value2: string }[],
        transactionType: string,
    };

    getAllowedCountries(val: object): any,

    CheckContactsPermission(askForPermission: boolean): Promise<boolean>;

    Share(message: string): void;

    RenderCardTypeIcon(cardNum: string, size: number, fill?: string, cardType?: string): React.Node;

    IsIOS(): boolean;

    ShakeAnimation(animationVar: any): void,

    GetProfileImageURI(imgName: string, size: 'small' | 'medium'): string

    GetNameBgColor(name: string): string,

    ColorCode(cardStatus: string): string,

    /**
     * second aprameter will tell if first time or not
     * @param askForPermission
     * @constructor
     */
    CheckNotificationPermission(askForPermission: boolean): Promise<{ enabled: boolean, isFirstTime: boolean }>,

    //function will return the unsubscribe function
    ReadNotificationMessages(): Promise<*>,

    PushNotificationNavigation(payload, notification): any,

    PushNotificationGetIdFromPayload(action: string, payload: Object): string,

    ValidIBAN(iban: string): boolean,

    LayoutAnimation(animationType: 'easeInEaseOut' | 'spring'): void,

    SendWhatsappMessage(phone: string, message: string): void

    PasscodeValidation(passcode: string): boolean

    GetCurrencyFlag(currency: string): string

    AddToAppleWallet(name: string, cardSuffix: string, callback: (result: { nonce: string, nonceSignature: string, certificates: string[] })=>void): void,
}

export type WalletTypes = 'C' | 'M';

export type APIHeaderType = {
    sessionId?: string,
    deviceToken?: string,
    lang?: 'EN' | 'AR',
    devPlatform?: 'Android' | 'IOS',
    appVersion: number | string,
    lat?: any,
    long?: any,
    securityToken?: string,
    refreshSecurityToken?: string,
    otpToken?: string,
    principleId?: string,
    principleType?: string,
    cardsToken?: string,
    cardEncryption?: string,
    moneygramSignature?: string,
}

export type IDTypeTyps = string;

export type APIResponseHeaderType = {
    sessionId?: string,
    securityToken?: string,
    refreshSecurityToken?: string,
    deviceToken?: string,
    refreshDeviceToken?: string,
    forceUpdate?: boolean,
    otpToken?: string,
    principleId?: string,
    principleType?: string,
    cardsToken?: string,
    cardEncryption?: string,
    moneygramSignature?: string,
}

export type APIResponseType = {
    withError: boolean,
    errorCode?: string,
    body: null | any
}

export type APIResponseStructureType = {
    body: Object,
    header: Object,
    http_header: APIResponseHeaderType
}

export type QRType = {
    to: 'merchant' | 'consumer',
    dynamic: boolean,
    masterCard?: string,
    visa?: string,
    unionPay?: string,
    SAQRid: string,
    ver: string,
    InstanceID: string,
    dateAndTime: string,
    CategoryCode: string,
    transAmount?: number | string,
    fixedFee?: number | string,
    percentFee?: number | string,
    merchantName: string,
    merchantCity: string,
    postalCode?: number | string,
    arName?: string,
    arCity?: string,
    crc: string,
    billNo?: string,
    mobileNo?: string,
    storeLabel?: string,
    loyeltyNo?: string,
    RefNo?: string,
    CustomerLabel?: string,
    TerminalLabel?: string,
    additionalData?: { additionalConsumerDataReq?: string, billNo: string, mobileNo: string, storeLabel: string, loyeltyNo: string, CustomerLabel: string, TerminalLabel: string, purposeOfTrans: string, merchantTaxID: string, merchantChannel: string, },
    tranVATamount?: string | number,
    purposeOfTrans?: string,
    merchantTaxID?: string,
    merchantChannel?: string,
}

export type CreditCardDetailsType = {
    cardHolderName?: string,
    cardNumber?: string,
    expiry?: string,
    cvv?: string,
    saveCard?: string,//boolean but will be as string
    nickname?: string,
    isFav: string,//boolean but will be as string
    savedCardInfo?: {
        maskedCardNumber: string,
        cardAlias: string,
        cardId: string,
        cvv2: string
    },
    isSavedCard?: boolean,
}
