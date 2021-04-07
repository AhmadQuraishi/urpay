// @flow

import {ScrollView} from 'react-native';
import React from 'react';
import Keychain from 'react-native-keychain';
import API from '../api';
import {Util} from './index';

class Constants {

    constructor(): * {
    }

    BE_DB_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
    MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA03BB/3FokXQPYDK1d6/T
rvVR3UK11f3fuSdYJgU6gxI94UjdDNskPbkuQeudZgtwOYepqTyE2V1d47AHa63L
nqifixPB8Ko3an5ipXtnC2AlJD9xUVZafI5rI1jtKnp1Mw+IGs6NHQ8fIHrvlGdQ
XyBUmH8uup45yt4ruLadAUkWh1K4zQII4E2RFznmwhyVrEvC9z15535//h01wP66
4oRZR9U+s1fnZfzbAmnUJEmv1Hx/F8SIovMQXYfSc6WKWjcP2HkBmbYo87C9ygvQ
AYFhcnGWFY9a7AtMRROXC3eQe1hy3FcDPD/C2xSX7LJwYnOx6/uoMQWPGPNZrR6g
VwIDAQAB
-----END PUBLIC KEY-----`;

    CARDS_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIGeMA0GCSqGSIb3DQEBAQUAA4GMADCBiAKBgG7cnPB7V2vykv09azXKR9G+rjFT
svKC1pLAYna4diKM9VB4mga2TLY3bBmvBMqcSOkeG1G8OAWe0tHkhsZtISSmJSg1
B4qVkyOryB8lfw8aKYsQ3eJJ5fLjRy8qQkF6vn/Rj29sWnXVfqDXLOzElQIXXm+S
9/5KVnH4YBPs7xTNAgMBAAE=
-----END PUBLIC KEY-----`;

    PAYMENT_GW_PASS = 'I1cA#N89Y!cc#8q';
    PAYMENT_GW_KEY = '02736708588002736708588002736708';
    PAYMENT_GW_TRNS_ID = 'QZtIfHtn233I17a';
    PAYMENT_GW_IV = 'PGKEYENCDECIVSPC';
    PAYMENT_HOST_URL = 'https://securepayments.alrajhibank.com.sa/pg/payment/hosted.htm';

    MOBILE_START_CODE = '05';
    COUNTRY_CODE = '+966';
    CURRENCY = 'SAR';
    CURRENCIES_LIST = {
        SAR: 'SAR',
        USD: 'USD',
    };


    POI_TYPES = {
        NATION_ID: 'NAT',
        IQAMA: 'IQA',

    };

    TOPUP_TYPES = {CREDIT: 'Credit', DEBIT: 'Debit'};

    //used to show the right icon
    CREDIT_CARD_TYPES = {VISA: 'VISA', MASTER: 'MASTER', MADA: 'MADA'};

    DATE_FORMAT = `DD/MM/YYYY`;
    TIME_FORMAT = `hh:mm A`;
    DATE_TIME_FORMAT = `${this.DATE_FORMAT} ${this.TIME_FORMAT}`;

    //used in wallet to wallet transfer call
    TRANSACTION_REQUEST_TYPES = {
        PAY: 'PAY_WALLET',
        PAY_WALLET: 'PAY_WALLET',
        PAY_STATIC_QR: 'PAY_STATIC_QR',
        PAY_DYNAMIC_QR: 'PAY_DYNAMIC_QR',
        PAY_MOBILE: 'PAY_MOBILE',
        CIN_CARD_VISA: 'CIN_CARD_VISA',
        CIN_CARD_MASTER: 'CIN_CARD_MASTER',
        CIN_CARD_MADA: 'CIN_CARD_MADA',
        CIN_APPLEPAY: 'CIN_APPLEPAY',
        COUT_SARIE: 'COUT_SARIE',
        CONSUMER_MONEY_REQUEST: 'CONSUMER_MONEY_REQUEST',
        MERCHANT_PAYMENT_REQUEST: 'MERCHANT_PAYMENT_REQUEST',
        SEND_MONEY: 'SEND_MONEY',
        COUT_BANK_ACCOUNT: 'COUT_BANK_ACCOUNT',
        PARTNER: 'PARTNER',
        BULK_TRANSFER: 'BULK_TRANSFER',
        PAY_MERCHANT_QR: 'PAY_MERCHANT_QR',
        CIN_SARIE: 'CIN_SARIE',
        PAY_MONEY_GRAM: 'PAY_MONEY_GRAM',
        PAY_MONEY_GRAM_REVERSAL: 'PAY_MONEY_GRAM_REVERSAL',
        CARD_UNLOAD: 'CARD_UNLOAD',
        DEFAULT_CARD_ISSUANCE: 'DEFAULT_CARD_ISSUANCE',
        PLATINUM_CARD_ISSUANCE: 'PLATINUM_CARD_ISSUANCE',
        CLASSIC_CARD_ISSUANCE: 'CLASSIC_CARD_ISSUANCE',
        CHARGE_BACK: 'CHARGE_BACK',
        CHARGE_BACK_REVERSAL: 'CHARGE_BACK_REVERSAL',
        REPRESENTEMENT: 'REPRESENTEMENT',
       // CARD_UNLOAD: 'CARD_UNLOAD',
        CARD_LOAD: 'CARD_LOAD',
        CARD_FEES: 'CARD_FEES',
        REVERSE_CARD_LOADING: 'REVERSE_CARD_LOADING',
        REVERSE_CARD_FEES: 'REVERSE_CARD_FEES',
        CARD_OVERDUES: 'CARD_OVERDUES',
        CARD_BLOCK_RELEASE: 'CARD_BLOCK_RELEASE',
        PAY_CARD_ECOM: 'PAY_CARD_ECOM',
        PAY_CARD_POS: 'PAY_CARD_POS',
        PAY_CARD_ATM: 'PAY_CARD_ATM',
        PAY_CARD_REVERSAL: 'PAY_CARD_REVERSAL',
        MERCHANT_REFUND: 'MERCHANT_REFUND',
    };

    TRANSACTION_TYPES = {
        CREDIT: 'CREDIT',
        DEBIT: 'DEBIT',
    };

    PAYMENT_STATUSES = {
        SUCCESS: 'Success',
    };

    //used in initiate payment (top-up)
    CARD_NETWORK = {
        MADA: 'MADA',
        VISA: 'VISA',
        MASTER: 'MASTER',
    };

    FEES_CATEGORIES = {
        FIXED: 'FIXED',
        PERCENTAGE: 'PERCENTAGE',
    };

    WALLET_TYPES = {
        CONSUMER: 'C',
        MERCHANT: 'M',
    };

    WALLET_STATUSES = {
        UNDER_APPROVAL: 'U',
        ACTIVE: 'A',
        DEACTIVATED: 'I',
        DELETED: 'D',
    };

    BIO_AUTH_OPTIONS = {
        accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
        authenticationPrompt: {title: 'Scan QR Code'},
        accessible: Keychain.ACCESSIBLE.ALWAYS,
        authenticationType: Keychain.AUTHENTICATION_TYPE.BIOMETRICS,
    };


    MADA_BIN = [
        '588845', '440647', '440795', '446404', '457865', '968208',
        '588846', '493428', '539931', '558848', '557606', '968210',
        '636120', '417633', '468540', '468541', '468542', '468543',
        '968201', '446393', '588847', '400861', '409201', '458456',
        '484783', '968205', '462220', '455708', '588848', '455036',
        '968203', '486094', '486095', '486096', '504300', '440533',
        '489317', '489318', '489319', '445564', '968211', '401757',
        '410685', '432328', '428671', '428672', '428673', '968206',
        '446672', '543357', '434107', '431361', '604906', '521076',
        '588850', '968202', '535825', '529415', '543085', '524130',
        '554180', '549760', '588849', '968209', '524514', '529741',
        '537767', '535989', '536023', '513213', '585265', '588983',
        '588982', '589005', '508160', '531095', '530906', '532013',
        '588851', '605141', '968204', '422817', '422818', '422819',
        '428331', '483010', '483011', '483012', '589206', '968207',
        '419593', '439954', '407197', '407395', '520058', '530060',
    ];


    INCOME_RANGE = [
        {value: '1', label: 'SAR 2,000 and below'},
        {value: '2', label: 'SAR 2,000 to 5,000'},
        {value: '3', label: 'SAR 5,000 to 10,000'},
        {value: '4', label: 'SAR 10,000 to 20,000'},
        {value: '5', label: 'SAR 20,000 and above'},
    ];

    BASIC_INCOME_SOURCE = [
        {value: '1', label: 'Salary'},
        {value: '2', label: 'Savings'},
        {value: '3', label: 'Government payments'},
        {value: '4', label: 'Inheritance'},
        {value: '5', label: 'Other'},
    ];

    JOB_CATEGORIES = [
        {value: '1', label: 'Advisor'},
        {value: '2', label: 'Announcer of the prayer'},
        {value: '3', label: 'Announcer'},
        {value: '4', label: 'Artist'},
        {value: '5', label: 'Attorney at law'},
        {value: '6', label: 'Accountant'},
        {value: '7', label: 'Administration'},
    ];

    ASYNC_STORAGE_KEYS = {
        DEVICE_TOKEN: 'deviceToken',
        REFRESH_DEVICE_TOKEN: 'refreshSessionToken',
        IS_LOGGED_IN: 'isLoggedIn',
        CONSUMER_ID: 'consumerId',
        NAME: 'name',
        IMG: 'img',
        BIO: 'bio',
        IS_FIRST_TIME_OPEN: 'isFirstTimeOpen',
        LANG: 'lang',
        WALLET_ID: 'walletId',
        SHOW_TOUR: 'show-tour',
        LAST_ACTION_TIME: 'last-action-time',
        POI: 'poiNumber',
        MOBILE: 'mobile',
        URPAY_CONTACTS_MOBILE: 'urpay-contacts',
        NOTIFICATION_DATA: 'notificationData',
    };

    APPLE_PAY_METHOD_DATA = [{
        supportedMethods: ['apple-pay'],
        data: {
            merchantIdentifier: 'merchant.org.reactjs.native.RAJHI',
            supportedNetworks: ['visa', 'mastercard', 'mada'],
            countryCode: 'SA',
            currencyCode: 'SAR',
        },
    }];

    TOP_UP_OPTION_IDS = {
        AL_RAJHI: 'al-rajhi',
        APPLE_PAY: 'apple-pay',
        DEBIT_CREDIT_CARD: 'debit-credit-card',
        BANK_TRANSFER: 'bank-transfer',
        SADAD: 'sadad',
    };

    LANGUAGES = {
        EN: 'en',
        AR: 'ar',
        UR: 'ur',
        HI: 'hi',
        BN: 'bn',
        TL: 'tl',
    };


    OTP_GENERATION_PURPOSE = {
        CONSUMER_REGISTRATION: '001',
        CONSUMER_LOGIN: '002',
        CONSUMER_LOGIN_NEW_MOBILE: '003',
        CONSUMER_RESET_PASSWORD: '005',
        MERCHANT_ADMIN_LOGIN: '004',
        CREATE_BENEFICIARY: '006',
        CARD_CHANGE_PIN: '008',

    };


    NOTIFICATION_METHODS = {
        SMS: 'SMS',
        EMAIL: 'EMAIL',
        PUSH: 'PUSH',
        INBOX: 'INBOX',
    };


    TIERS_LIST = {
        A: '3',
        B: '4',
        C: '5',
    };
    //todo check with BE what are expected statuses
    USER_STATUS = {
        ACTIVE: 'ACTIVE',
        INACTIVE: 'INACTIVE',
    };

    ACTIONS_LIST = {
        SHARE: 'SHARE',
        SPLIT: 'SPLIT',
        DISPUTE: 'DISPUTE',
        MONEYGRAM_CANCEL: 'MG_CANCEL',
    };
    FORGET_PASSWORD_FIELDS = {
        ID_FIELDS: ['ID_EXPIRY_DATE', 'ID_EXPIRY_DATE_HIJRI'],
        BIRTHDAY_FIELDS: ['DATE_OF_BIRTH', 'DATE_OF_BIRTH_HIJRI'],
    };

    PURPOSE_OF_TRANSFER = [
        {label: 'Personal Transfer to Individual', value: '001'},
        {label: 'Transfer to Family or Friends', value: '002'},
        {label: 'Labor Working for Individual', value: '004'},
        {label: 'Travel', value: '005'},
    ];

    RELATION_SHIP_LIST = [
        {label: 'My Own', value: '001'},
        {label: 'My family', value: '002'},
        {label: 'My friend', value: '003'},
        {label: 'Service provider', value: '004'},
        {label: 'Other', value: '005'},
    ];

    PRODUCTS = {
        '0001': 'Platinum',
        '0002': 'Classic',
    };

    CARD_TYPES = {
        '4': 'Digital',
        '1': 'Physical',
        '2': 'Physical',
        // PHYSICAL_CARD: { label: "Physical Card", value: "1" | "2" },
        // DIGITAL_CARD: { label: "Digital Card", value: "4" },
    };

    MONEY_GRAM_ID_TYPES_OPTIONS = [
        {label: 'Alien ID', value: 'ALN'},
        {label: 'International ID', value: 'INT'},
        {label: 'Social Security', value: 'SSN'},
        {label: 'Tax ID', value: 'TAX'},
    ];

    MONEY_GRAM_PURPOSE_OF_TRANSFER = [
        {label: 'BUSINESS_EXPENSE', value: 'BUSINESS_EXPENSE'},
        {label: 'DONATION', value: 'DONATION'},
        {label: 'EDUCATION_TRAIN', value: 'EDUCATION_TRAIN'},
        {label: 'GIFT', value: 'GIFT'},
        {label: 'INVEST_SAVING', value: 'INVEST_SAVING'},
        {label: 'LEGAL_OBLIGATION', value: 'LEGAL_OBLIGATION'},
        {label: 'LOAN', value: 'LOAN'},
        {label: 'TRAVEL_EXPENSES', value: 'TRAVEL_EXPENSES'},
        {label: 'BILLS', value: 'BILLS'},
        {label: 'FOOD', value: 'FOOD'},
        {label: 'MEDICAL', value: 'MEDICAL'},
        {label: 'PURCHASE_GOODS', value: 'PURCHASE_GOODS'},
        {label: 'SALARY', value: 'SALARY'},
        {label: 'I_DO_NOT_KNOW', value: 'I_DO_NOT_KNOW'},
    ];

    MONEY_GRAM_CANCEL_REASON = [
        {label: 'NO RCV LOC', value: 'NO_RCV_LOC'},
        {label: 'WRONG SERVICE', value: 'WRONG_SERVICE'},
        {label: 'NO TQ', value: 'NO_TQ'},
        {label: 'INCORRECT AMT', value: 'INCORRECT_AMT'},
        {label: 'MS NOT USED', value: 'MS_NOT_USED'},
    ];

    MONEY_GRAM_INTENDED_USE = [
        {label: 'BUSINESS RELATED', value: 'BUSINESS_RELATED'},
        {label: 'CHARITY SUPPORT', value: 'CHARITY_SUPPORT'},
        {label: 'FAMILY FRIENDS SUPPORT', value: 'FAMILY_FRIENDS_SUPPORT'},
        {label: 'THIRD PARTY', value: 'THIRD_PARTY'},
    ];

    MONEY_GRAM_OCCUPATION_OPTIONS = [
        {label: 'ADMIN', value: 'ADMIN'},
        {label: 'AGRICULTURE', value: 'AGRICULTURE'},
        {label: 'AUTOMOTIVE_SALES', value: 'AUTOMOTIVE_SALES'},
        {label: 'BANKING', value: 'BANKING'},
        {label: 'CLERGY', value: 'CLERGY'},
        {label: 'COMPUTER', value: 'COMPUTER'},
        {label: 'CUSTOMER_CARE', value: 'CUSTOMER_CARE'},
        {label: 'EDUCATION', value: 'EDUCATION'},
        {label: 'ENGINEER', value: 'ENGINEER'},
        {label: 'FACTORY', value: 'FACTORY'},
        {label: 'HEALTH_SERVICES', value: 'HEALTH_SERVICES'},
        {label: 'PUBLIC_OFFICIAL', value: 'PUBLIC_OFFICIAL'},
        {label: 'RESTAURANT', value: 'RESTAURANT'},
        {label: 'RETIRED', value: 'RETIRED'},
        {label: 'STUDENT', value: 'STUDENT'},
        {label: 'UNEMPLOYED', value: 'UNEMPLOYED'},
        {label: 'CONSULTING', value: 'CONSULTING'},
        {label: 'ENTERTAINMENT', value: 'ENTERTAINMENT'},
        {label: 'EXECUTIVE', value: 'EXECUTIVE'},
        {label: 'EXPLICIT_SERVICES', value: 'EXPLICIT_SERVICES'},
        {label: 'HUMAN_RESOURCES', value: 'HUMAN_RESOURCES'},
        {label: 'LEGAL', value: 'LEGAL'},
        {label: 'PERSONAL_SERVICES', value: 'PERSONAL_SERVICES'},
        {label: 'SPORT', value: 'SPORT'},
        {label: 'ENTREPRENEUR', value: 'ENTREPRENEUR'},
    ];

    //________________________________________ Cards ______________________________
    CARDS_STATUS =
        [
            {value: '00', label: 'NORMAL'},
            {value: '01', label: 'PIN TRIES EXCEEDED'},
            {value: '02', label: 'NOT YET ISSUED'},
            {value: '03', label: 'CARD EXPIRED'},
            {value: '04', label: 'LOST'},
            {value: '05', label: 'STOLEN'},
            {value: '06', label: 'CUSTOMER CLOSE'},
            {value: '07', label: 'BANK CANCELLED'},
            {value: '08', label: 'FRAUD'},
            {value: '09', label: 'DAMAGED'},
            {value: '20', label: 'PENDING_ISSUANCE'},
            {value: '21', label: 'CARD_EXTRACTED'},
            {value: '22', label: 'EXTRACTION_FAILED'},
            {value: '23', label: 'FAILED PRINTING BULK'},
            {value: '24', label: 'FAILED PRINTING INST'},
            {value: '30', label: 'PENDING_ACTIVATION'},
            {value: '50', label: 'Safe Block'},
            {value: '51', label: 'Temporary Block'},
        ];

    CARDS_PRODUCTS_LIST = [
        {
            id: API.CONSTANTS.CARDS_PRODUCTS.VISA_PLATINUM_MULTI_CURRENCY,
            title: 'Platinum',
            subTitle: 'Multi Currency Card',
            type: this.CREDIT_CARD_TYPES.VISA,
            features: [
                {
                    title: 'Cashback',
                    subTitle: 'Earn 0.2% cash back for card purchases',
                    valueType: 'currency',
                    value: null,
                    currency: '',
                },
                {
                    title: 'Payment Control & Spending limits',
                    subTitle: 'Manage and Control your expenses easily',
                    valueType: null,
                    value: '',
                },
                {
                    title: 'Apple Payments',
                    subTitle: 'Enjoy using your card with Apple Pay on your iPhone, Apple Watch, iPad',
                    valueType: null,
                    value: '',
                },
                {
                    title: 'Tap to Pay',
                    subTitle: 'One-step easy and simple way to pay',
                    valueType: null,
                    value: '',
                },
            ],
            themes: [
                {
                    id: 'aa',
                    title: 'Platinum - Royal',
                    bg: '',
                    bgType: 'static',
                    type: this.CREDIT_CARD_TYPES.VISA,
                },
                {
                    id: 'bb',
                    title: 'Platinum - Royal',
                    bg: '',
                    bgType: 'static',
                    type: this.CREDIT_CARD_TYPES.VISA,
                },
            ],
        },
        {
            id: API.CONSTANTS.CARDS_PRODUCTS.VISA_PREPAID_STANDARD,
            title: 'Classic',
            subTitle: 'SAR currency card',
            type: this.CREDIT_CARD_TYPES.VISA,
            features: [
                {
                    title: 'Cashback',
                    subTitle: 'Earn 0.2% cash back for card purchases',
                    valueType: 'currency',
                    value: null,
                    currency: '',
                },
                {
                    title: 'Payment Control & Spending limits',
                    subTitle: 'Manage and Control your expenses easily',
                    valueType: null,
                    value: '',
                },
                {
                    title: 'Apple Payments',
                    subTitle: 'Enjoy using your card with Apple Pay on your iPhone, Apple Watch, iPad',
                    valueType: null,
                    value: '',
                },
                {
                    title: 'Tap to Pay',
                    subTitle: 'One-step easy and simple way to pay',
                    valueType: null,
                    value: '',
                },
            ],
            themes: [
                {
                    id: 'aa',
                    title: 'Platinum - Royal',
                    bg: '',
                    bgType: 'static',
                    type: this.CREDIT_CARD_TYPES.VISA,
                },
                {
                    id: 'bb',
                    title: 'Platinum - Royal',
                    bg: '',
                    bgType: 'static',
                    type: this.CREDIT_CARD_TYPES.VISA,
                },
            ],
        },
    ];
    CLAIM_REASON =
        [
            {value: '30', label: 'SERVICES NOT PROVIDED OR GOODS NOT RECEIVED'},
            // {value: '32', label: 'FRAUD TRAN BEFORE VALID DATE (UK) D'},
            // {value: '41', label: ' CANCELLED RECURRING TXN'},
            // {value: '53', label: 'NOT AS DESCRIBED OR DEFECTIVE GOODS'},
            // {value: '57', label: 'UNAUTHORISED MULTIPLE TXNS'},
            // {value: '60', label: 'ILLEGIBLE FULFILLMENT'},
            // {value: '62', label: 'COUNTERFEIT TRANSACTION'},
            // {value: '70', label: 'CARD RECOVERY BULLETIN OR EXCEPTION FILE '},
            // {value: '71', label: 'DECLINED AUTHORISATION'},
            // {value: '72', label: 'NO AUTHORIZATION'},
            // {value: '73', label: 'EXPIRED CARD'},
            // {value: '74', label: 'LATE PRESENTMENT'},
            // {value: '75', label: 'TXN NOT RECOGNIZED'},
            // {value: '76', label: 'WRONG CURRENCY OR TXNCODE OR DOMESTIC TXN PROC. VIOLATION'},
            // {value: '77', label: 'NON-MATCHING ACCOUNT NUMBER'},
            // {value: '78', label: 'SERVICE CODE VIOLATION'},
            // {value: '80', label: 'INCORRECT TXN AMOUNT OR PAN '},
            {value: '81', label: 'FRAUD - CARD PRESENT ENVIRONMENT'},
            {value: '82', label: 'DUPLICATE PROCESSING '},
            {value: '83', label: 'FRAUD - CARD ABSENT ENVIRONMENT'},
            {value: '0', label: 'Other'},
            // {value: '85', label: 'CREDIT NOT PROCESSED'},
            // {value: '86', label: 'PAID BY OTHER MEANS'},
            // {value: '90', label: 'NON-RECEIPT OF CASH OR LOAD TXN VALUE AT ATM OR LOAD DEVICE '},
            // {value: '93', label: 'RISK IDENTIFICATION SERVICE'},
            // {value: '28', label: 'CARDHOLDER REQUESTS SIGNED COPY'},
            // {value: '29', label: 'VEHICLE LEASING TRANSACTION (COPY)'},
            // {value: '96', label: 'TXN EXCEEDS LIMITED AMOUNT '},
            // {value: '30', label: 'CARDHOLDER/DISPUTE (COPY)'},
            // {value: '32', label: 'CARDHOLDER DOES NOT RECOGNIZE TRANSACTION'},
            // {value: '33', label: 'FRAUD ANALYSIS REQUEST '},
            // {value: '34', label: 'LEGAL PROCESS REQUEST'},
        ];

}

module.exports = new Constants();
