// @flow

import {ScrollView} from 'react-native';
import React from 'react';
import i18n from '../i18next/i18n';
import Keychain from 'react-native-keychain';
import API from '../api';
import {Util} from './index';

export class Constants {

    constructor(): * {
    }

    BE_DB_PUBLIC_KEY: * = `-----BEGIN PUBLIC KEY-----
    MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA03BB/3FokXQPYDK1d6/T
rvVR3UK11f3fuSdYJgU6gxI94UjdDNskPbkuQeudZgtwOYepqTyE2V1d47AHa63L
nqifixPB8Ko3an5ipXtnC2AlJD9xUVZafI5rI1jtKnp1Mw+IGs6NHQ8fIHrvlGdQ
XyBUmH8uup45yt4ruLadAUkWh1K4zQII4E2RFznmwhyVrEvC9z15535//h01wP66
4oRZR9U+s1fnZfzbAmnUJEmv1Hx/F8SIovMQXYfSc6WKWjcP2HkBmbYo87C9ygvQ
AYFhcnGWFY9a7AtMRROXC3eQe1hy3FcDPD/C2xSX7LJwYnOx6/uoMQWPGPNZrR6g
VwIDAQAB
-----END PUBLIC KEY-----`;

    CARDS_PUBLIC_KEY: * = `-----BEGIN PUBLIC KEY-----
MIGeMA0GCSqGSIb3DQEBAQUAA4GMADCBiAKBgG7cnPB7V2vykv09azXKR9G+rjFT
svKC1pLAYna4diKM9VB4mga2TLY3bBmvBMqcSOkeG1G8OAWe0tHkhsZtISSmJSg1
B4qVkyOryB8lfw8aKYsQ3eJJ5fLjRy8qQkF6vn/Rj29sWnXVfqDXLOzElQIXXm+S
9/5KVnH4YBPs7xTNAgMBAAE=
-----END PUBLIC KEY-----`;

    PAYMENT_GW_PASS: string = 'I1cA#N89Y!cc#8q';
    PAYMENT_GW_KEY: string = '02736708588002736708588002736708';
    PAYMENT_GW_TRNS_ID: string = 'QZtIfHtn233I17a';
    PAYMENT_GW_IV: string = 'PGKEYENCDECIVSPC';
    PAYMENT_HOST_URL: string = 'https://securepayments.alrajhibank.com.sa/pg/payment/hosted.htm';

    MOBILE_START_CODE: string = '05';
    COUNTRY_CODE: string = '+966';
    CURRENCY: string = 'SAR';
    CURRENCIES_LIST: { SAR: string, USD: string } = {
        SAR: 'SAR',
        USD: 'USD',
    };


    EVENTS_LIST = {
        TOPUP_OPTIONS: 'TOPUP_OPTIONS',
        ADD_NEW_CURRENCY: 'ADD-NEW-CURRENCY',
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
        DEFAULT_CARD_ISSUANCE: 'DEFAULT_CARD_ISSUANCE',
        PLATINUM_CARD_ISSUANCE: 'PLATINUM_CARD_ISSUANCE',
        CLASSIC_CARD_ISSUANCE: 'CLASSIC_CARD_ISSUANCE',
        CHARGE_BACK: 'CHARGE_BACK',
        CHARGE_BACK_REVERSAL: 'CHARGE_BACK_REVERSAL',
        REPRESENTEMENT: 'REPRESENTEMENT',
        CARD_UNLOAD: 'CARD_UNLOAD',
        CARD_LOAD: 'CARD_LOAD',
        CARD_LOADING: 'CARD_LOADING',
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
        MERCHANT_PAYOUT:'MERCHANT_PAYOUT',
        CIN_LOYALTY: 'CIN_LOYALTY',
        // CARD_FEES:'',
        PAY_CARD_PARTIAL_REVERSAL:'PAY_CARD_PARTIAL_REVERSAL',
        PAY_CARD_PARTIAL_REVERSAL_CLEARANCE:'PAY_CARD_PARTIAL_REVERSAL_CLEARANCE',
        PAY_CARD_REFUND:' PAY_CARD_REFUND',
        PAY_CARD_REFUND_CLEARANCE:'PAY_CARD_REFUND_CLEARANCE',
        PAY_MONEY_GRAM_AUTO_REVERSAL:'PAY_MONEY_GRAM_AUTO_REVERSAL',
        SYSTEM_ONHOLD_TOPUP_RELEASE:'SYSTEM_ONHOLD_TOPUP_RELEASE',
        ECOMMERCE_PAY:'ECOMMERCE_PAY',
        PSP_ECOMMERCE_PAY:'PSP_ECOMMERCE_PAY',
        OVERDUE_RELEASE:'OVERDUE_RELEASE',
        PAY_CARD_EXPIRED_REVERSAL:'PAY_CARD_EXPIRED_REVERSAL',
        // CIN_CARD_VISA:'',
        // CIN_CARD_MASTER:'',
        // CIN_CARD_MADA:'',
        // CIN_APPLEPAY:'',
        CIN_BANK:'CIN_BANK',
        // CIN_SARIE:'',
        // CIN_LOYALTY:'',
        COUT_BANK:'COUT_BANK',
        // COUT_SARIE:'',
        COUT_SARIE_EXPRESS:'COUT_SARIE_EXPRESS',
        // PAY_MONEY_GRAM:'',
        // PAY_MONEY_GRAM_REVERSAL:'',
        // PAY_WALLET:'',
        // PAY_MOBILE:'',
        // PAY_MERCHANT_QR:'',
        MERCHANT_PAY_MERCHANT:'MERCHANT_PAY_MERCHANT',
        CARD_OVERDUES_BID:'CARD_OVERDUES_BID',
        PAY_CARD_POS_CLEARANCE:'PAY_CARD_POS_CLEARANCE',
        PAY_CARD_ATM_CLEARANCE:'PAY_CARD_ATM_CLEARANCE',
        PAY_CARD_REVERSAL_CLEARANCE:'PAY_CARD_REVERSAL_CLEARANCE',
        PAY_CARD_ECOM_CLEARANCE:'PAY_CARD_ECOM_CLEARANCE',
        CARD_ANNUAL_FEES:'CARD_ANNUAL_FEES',
        CARD_ISSUE_ACCOUNT_FEES:'CARD_ISSUE_ACCOUNT_FEES',
        AUTO_MERCHANT_CASHOUT:'AUTO_MERCHANT_CASHOUT',
        BKF_TRANSFER:'BKF_TRANSFER',
        // MERCHANT_PAYOUT:'',
        EXTERNAL_TERMINAL:'EXTERNAL_TERMINAL',
        BKF_REFUND:'BKF_REFUND',
        MOBILE_TOP_UP:'MOBILE_TOP_UP',
        MARKETPLACE_PAY:'MARKETPLACE_PAY',
        MARKETPLACE_PAY_REVERSAL:'MARKETPLACE_PAY_REVERSAL',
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
        LOYALTY_POINTS: 'loyalty-points',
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
        MONEYGRAM_AMEND: 'MG_AMEND',
    };
    FORGET_PASSWORD_FIELDS = {
        ID_FIELDS: ['ID_EXPIRY_DATE', 'ID_EXPIRY_DATE_HIJRI'],
        BIRTHDAY_FIELDS: ['DATE_OF_BIRTH', 'DATE_OF_BIRTH_HIJRI'],
    };

    PURPOSE_OF_TRANSFER: { label: string, value: string }[] = [
        {label: i18n.t('general.purposeOfTransferLOV.personal_transfer'), value: '001'},
        {label: i18n.t('general.purposeOfTransferLOV.transfer_to_family'), value: '002'},
        {label: i18n.t('general.purposeOfTransferLOV.labor_working_individual'), value: '004'},
        {label: i18n.t('general.purposeOfTransferLOV.travel'), value: '005'},
    ];

    RELATION_SHIP_LIST: { label: string, value: string }[] = [
        {label: i18n.t('general.relation_ship_lov.my_own'), value: '001'},
        {label: i18n.t('general.relation_ship_lov.my_family'), value: '002'},
        {label: i18n.t('general.relation_ship_lov.my_friend'), value: '003'},
        {label: i18n.t('general.relation_ship_lov.service_provider'), value: '004'},
        {label: i18n.t('general.relation_ship_lov.other'), value: '005'},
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
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.BUSINESS_EXPENSE'), value: 'BUSINESS_EXPENSE'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.DONATION'), value: 'DONATION'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.EDUCATION_TRAIN'), value: 'EDUCATION_TRAIN'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.GIFT'), value: 'GIFT'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.INVEST_SAVING'), value: 'INVEST_SAVING'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.LEGAL_OBLIGATION'), value: 'LEGAL_OBLIGATION'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.LOAN'), value: 'LOAN'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.TRAVEL_EXPENSES'), value: 'TRAVEL_EXPENSES'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.BILLS'), value: 'BILLS'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.FOOD'), value: 'FOOD'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.MEDICAL'), value: 'MEDICAL'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.PURCHASE_GOODS'), value: 'PURCHASE_GOODS'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.SALARY'), value: 'SALARY'},
        {label: i18n.t('moneyGram.PURPOSE_OF_TRANSFER.I_DO_NOT_KNOW'), value: 'I_DO_NOT_KNOW'},

    ];

    MONEY_GRAM_CANCEL_REASON = [
        {label: i18n.t('moneyGram.NO_RCV_LOC'), value: 'NO_RCV_LOC'},
        {label: i18n.t('moneyGram.WRONG_SERVICE'), value: 'WRONG_SERVICE'},
        //{label: 'NO TQ', value: 'NO_TQ'},
        {label: i18n.t('moneyGram.INCORRECT_AMT'), value: 'INCORRECT_AMT'},
        //{label: 'MS NOT USED', value: 'MS_NOT_USED'},
    ];
    //
    MONEY_GRAM_INTENDED_USE = [
        {label: i18n.t('moneyGram.INTENDED_USE.BUSINESS_RELATED'), value: 'BUSINESS_RELATED'},
        {label: i18n.t('moneyGram.INTENDED_USE.CHARITY_SUPPORT'), value: 'CHARITY_SUPPORT'},
        {label: i18n.t('moneyGram.INTENDED_USE.FAMILY_FRIENDS_SUPPORT'), value: 'FAMILY_FRIENDS_SUPPORT'},
        {label: i18n.t('moneyGram.INTENDED_USE.THIRD_PARTY'), value: 'THIRD_PARTY'},
    ];
    MONEY_GRAM_OCCUPATION_OPTIONS = [
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.ADMIN'), value: 'ADMIN'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.AGRICULTURE'), value: 'AGRICULTURE'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.AUTOMOTIVE_SALES'), value: 'AUTOMOTIVE_SALES'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.BANKING'), value: 'BANKING'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.CLERGY'), value: 'CLERGY'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.COMPUTER'), value: 'COMPUTER'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.CUSTOMER_CARE'), value: 'CUSTOMER_CARE'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.EDUCATION'), value: 'EDUCATION'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.ENGINEER'), value: 'ENGINEER'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.FACTORY'), value: 'FACTORY'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.HEALTH_SERVICES'), value: 'HEALTH_SERVICES'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.PUBLIC_OFFICIAL'), value: 'PUBLIC_OFFICIAL'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.RESTAURANT'), value: 'RESTAURANT'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.RETIRED'), value: 'RETIRED'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.STUDENT'), value: 'STUDENT'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.UNEMPLOYED'), value: 'UNEMPLOYED'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.CONSULTING'), value: 'CONSULTING'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.ENTERTAINMENT'), value: 'ENTERTAINMENT'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.EXECUTIVE'), value: 'EXECUTIVE'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.EXPLICIT_SERVICES'), value: 'EXPLICIT_SERVICES'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.HUMAN_RESOURCES'), value: 'HUMAN_RESOURCES'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.LEGAL'), value: 'LEGAL'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.PERSONAL_SERVICES'), value: 'PERSONAL_SERVICES'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.SPORT'), value: 'SPORT'},
        {label: i18n.t('moneyGram.OCCUPATION_OPTIONS.ENTREPRENEUR'), value: 'ENTREPRENEUR'},
    ];
    MONEY_GRAM_DELIVRY_OPTIONS = {
        WILL_CALL: i18n.t('beneficiaries.WILL_CALL'),
        BANK_DEPOSIT: i18n.t('beneficiaries.BANK_DEPOSIT'),
    };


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
    ];
    CLAIM_REASON =
        [
            {value: '0', label: 'Other'},
            // {value: '30', label: 'SERVICES NOT PROVIDED OR GOODS NOT RECEIVED'},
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
            {value: '81', label: 'I did not do it “Fraud”'},
            {value: '82', label: 'Duplicate transaction '},
            {value: '83', label: 'I did not do it “Fraud”'},
            // {value: '85', label: 'CREDIT NOT PROCESSED'},
            // {value: '86', label: 'PAID BY OTHER MEANS'},
            // {value: '90', label: 'NON-RECEIPT OF CASH OR LOAD TXN VALUE AT ATM OR LOAD DEVICE '},
            // {value: '93', label: 'RISK IDENTIFICATION SERVICE'},
            // {value: '28', label: 'CARDHOLDER REQUESTS SIGNED COPY'},
            // {value: '29', label: 'VEHICLE LEASING TRANSACTION (COPY)'},
            // {value: '96', label: 'TXN EXCEEDS LIMITED AMOUNT In case the claim type is a retreival request'},
            {value: '30', label: 'Non-receipt of Cash from ATM'},
            // {value: '32', label: 'CARDHOLDER DOES NOT RECOGNIZE TRANSACTION'},
            // {value: '33', label: 'FRAUD ANALYSIS REQUEST '},
            // {value: '34', label: 'LEGAL PROCESS REQUEST'},
        ];
    COUNTRIES = [
        {name: 'Select All', code: 'All'},
        {name: 'Afghanistan', code: '004'},
        {name: 'Albania', code: '008'},
        {name: 'Algeria', code: '012'},
        {name: 'American Samoa', code: '016'},
        {name: 'AndorrA', code: '020'},
        {name: 'Angola', code: '024'},
        {name: 'Anguilla', code: '660'},
        {name: 'Antarctica', code: '010'},
        {name: 'Antigua and Barbuda', code: '028'},
        {name: 'Argentina', code: '032'},
        {name: 'Armenia', code: '051'},
        {name: 'Aruba', code: '533'},
        {name: 'Australia', code: '036'},
        {name: 'Austria', code: '040'},
        {name: 'Azerbaijan', code: '031'},
        {name: 'Bahamas', code: '044'},
        {name: 'Bahrain', code: '048'},
        {name: 'Bangladesh', code: '050'},
        {name: 'Barbados', code: '052'},
        {name: 'Belarus', code: '112'},
        {name: 'Belgium', code: '056'},
        {name: 'Belize', code: '084'},
        {name: 'Benin', code: '204'},
        {name: 'Bermuda', code: '060'},
        {name: 'Bhutan', code: '064'},
        {name: 'Bolivia', code: '068'},
        {name: 'Bonaire, Sint Eustatius and Saba', code: '535'},
        {name: 'Bosnia and Herzegovina', code: '070'},
        {name: 'Botswana', code: '072'},
        {name: 'Bouvet Island', code: '074'},
        {name: 'Brazil', code: '076'},
        {name: 'British Indian Ocean Territory', code: '086'},
        {name: 'Brunei Darussalam', code: '096'},
        {name: 'Bulgaria', code: '100'},
        {name: 'Burkina Faso', code: '854'},
        {name: 'Burundi', code: '108'},
        {name: 'Cabo Verde', code: '132'},
        {name: 'Cambodia', code: '116'},
        {name: 'Cameroon', code: '120'},
        {name: 'Cayman Islands', code: '136'},
        {name: 'Central African Republic', code: '140'},
        {name: 'Chad', code: '148'},
        {name: 'Chile', code: '152'},
        {name: 'Christmas Island', code: '162'},
        {name: 'Cocos (Keeling) Islands', code: '166'},
        {name: 'Colombia', code: '170'},
        {name: 'Comoros', code: '174'},
        {name: 'Congo', code: '180'},
        {name: 'Cook Islands', code: '184'},
        {name: 'Costa Rica', code: '188'},
        {name: 'Croatia', code: '191'},
        {name: 'Cuba', code: '192'},
        {name: 'Curaçao', code: '531'},
        {name: 'Cyprus', code: '196'},
        {name: 'Czechia', code: '203'},
        {name: 'Côte d\'Ivoire', code: '384'},
        {name: 'Canada', code: '124'},
        {name: 'China', code: '156'},
        {name: 'Denmark', code: '208'},
        {name: 'Djibouti', code: '262'},
        {name: 'Dominica', code: '212'},
        {name: 'Dominican Republic', code: '214'},
        {name: 'Egypt', code: '818'},
        {name: 'Ecuador', code: '218'},
        {name: 'El Salvador', code: '222'},
        {name: 'Equatorial Guinea', code: '226'},
        {name: 'Eritrea', code: '232'},
        {name: 'Estonia', code: '233'},
        {name: 'Eswatini', code: '748'},
        {name: 'Ethiopia', code: '231'},
        {name: 'Falkland Islands', code: '238'},
        {name: 'Faroe Islands', code: '234'},
        {name: 'Fiji', code: '242'},
        {name: 'Finland', code: '246'},
        {name: 'France', code: '250'},
        {name: 'French Guiana', code: '254'},
        {name: 'French Polynesia', code: '258'},
        {name: 'French Southern Territories', code: '260'},
        {name: 'Gabon', code: '266'},
        {name: 'Gambia', code: '270'},
        {name: 'Georgia', code: '268'},
        {name: 'Germany', code: '276'},
        {name: 'Ghana', code: '288'},
        {name: 'Gibraltar', code: '292'},
        {name: 'Greece', code: '300'},
        {name: 'Greenland', code: '304'},
        {name: 'Grenada', code: '308'},
        {name: 'Guadeloupe', code: '312'},
        {name: 'Guam', code: '316'},
        {name: 'Guatemala', code: '320'},
        {name: 'Guinea', code: '324'},
        {name: 'Guinea-Bissau', code: '624'},
        {name: 'Guyana', code: '328'},
        {name: 'Haiti', code: '332'},
        {name: 'Heard Island and McDonald Islands', code: '334'},
        {name: 'Holy See', code: '336'},
        {name: 'Honduras', code: '340'},
        {name: 'Hong Kong', code: '344'},
        {name: 'Hungary', code: '348'},
        {name: 'Iceland', code: '352'},
        {name: 'Italy', code: '380'},
        {name: 'India', code: '356'},
        {name: 'Indonesia', code: '360'},
        {name: 'Iran', code: '364'},
        {name: 'Iraq', code: '368'},
        {name: 'Ireland', code: '372'},
        {name: 'Japan', code: '392'},
        {name: 'Jordan', code: '400'},
        {name: 'Jamaica', code: '388'},
        {name: 'Kuwait', code: '414'},
        {name: 'Kenya', code: '404'},
        {name: 'Kazakhstan', code: '398'},
        {name: 'Kiribati', code: '296'},
        {name: 'North Korea', code: '408'},
        {name: 'the Republic of Korea', code: '410'},
        {name: 'Kyrgyzstan', code: '417'},
        {name: 'Lao\'s', code: '418'},
        {name: 'Latvia', code: '428'},
        {name: 'Lebanon', code: '422'},
        {name: 'Lesotho', code: '426'},
        {name: 'Liberia', code: '430'},
        {name: 'Libya', code: '434'},
        {name: 'Liechtenstein', code: '438'},
        {name: 'Lithuania', code: '440'},
        {name: 'Luxembourg', code: '442'},
        {name: 'Macao', code: '446'},
        {name: 'Madagascar', code: '450'},
        {name: 'Malawi', code: '454'},
        {name: 'Maldives', code: '462'},
        {name: 'Mali', code: '466'},
        {name: 'Malta', code: '470'},
        {name: 'Malaysia', code: '458'},
        {name: 'Marshall Islands', code: '584'},
        {name: 'Martinique', code: '474'},
        {name: 'Mauritania', code: '478'},
        {name: 'Mauritius', code: '480'},
        {name: 'Mayotte', code: '175'},
        {name: 'Mexico', code: '484'},
        {name: 'Micronesia', code: '583'},
        {name: 'Moldova', code: '498'},
        {name: 'Monaco', code: '492'},
        {name: 'Mongolia', code: '496'},
        {name: 'Montenegro', code: '499'},
        {name: 'Montserrat', code: '500'},
        {name: 'Mozambique', code: '508'},
        {name: 'Morocco', code: '504'},
        {name: 'Myanmar', code: '104'},
        {name: 'Namibia', code: '516'},
        {name: 'Nauru', code: '520'},
        {name: 'Nepal', code: '524'},
        {name: 'Netherlands', code: '528'},
        {name: 'New Caledonia', code: '540'},
        {name: 'New Zealand', code: '554'},
        {name: 'Nicaragua', code: '558'},
        {name: 'Niger', code: '562'},
        {name: 'Nigeria', code: '566'},
        {name: 'Niue', code: '570'},
        {name: 'Norfolk Island', code: '574'},
        {name: 'Northern Mariana Islands', code: '580'},
        {name: 'Norway', code: '578'},
        {name: 'Oman', code: '512'},
        {name: 'Pakistan', code: '586'},
        {name: 'Palau', code: '585'},
        {name: 'Palestine', code: '275'},
        {name: 'Panama', code: '591'},
        {name: 'Papua New Guinea', code: '598'},
        {name: 'Paraguay', code: '600'},
        {name: 'Peru', code: '604'},
        {name: 'Philippines', code: '608'},
        {name: 'Pitcairn', code: '612'},
        {name: 'Poland', code: '616'},
        {name: 'Portugal', code: '620'},
        {name: 'Puerto Rico', code: '630'},
        {name: 'Qatar', code: '634'},
        {name: 'Republic of North Macedonia', code: '807'},
        {name: 'Romania', code: '642'},
        {name: 'Russia', code: '643'},
        {name: 'Rwanda', code: '646'},
        {name: 'Réunion', code: '638'},
        {name: 'Saint Helena', code: '654'},
        {name: 'Saint Kitts and Nevis', code: '659'},
        {name: 'Saint Lucia', code: '662'},
        {name: 'Saint Pierre and Miquelon', code: '666'},
        {name: 'Saint Vincent and the Grenadines', code: '670'},
        {name: 'Samoa', code: '882'},
        {name: 'San Marino', code: '674'},
        {name: 'Sao Tome and Principe', code: '678'},
        {name: 'Senegal', code: '686'},
        {name: 'Serbia', code: '688'},
        {name: 'Seychelles', code: '690'},
        {name: 'Sierra Leone', code: '694'},
        {name: 'Singapore', code: '702'},
        {name: 'Sint Maarten', code: '534'},
        {name: 'Slovakia', code: '703'},
        {name: 'Slovenia', code: '705'},
        {name: 'Solomon Islands', code: '090'},
        {name: 'Somalia', code: '706'},
        {name: 'South Africa', code: '710'},
        {name: 'South Sudan', code: '728'},
        {name: 'Spain', code: '724'},
        {name: 'Sri Lanka', code: '144'},
        {name: 'Sudan', code: '729'},
        {name: 'Suriname', code: '740'},
        {name: 'Svalbard and Jan Mayen', code: '744'},
        {name: 'Sweden', code: '752'},
        {name: 'Switzerland', code: '756'},
        {name: 'Syrian Arab Republic', code: '760'},
        {name: 'Taiwan', code: '158'},
        {name: 'Tajikistan', code: '762'},
        {name: 'Thailand', code: '764'},
        {name: 'Timor-Leste', code: '626'},
        {name: 'Togo', code: '768'},
        {name: 'Tokelau', code: '772'},
        {name: 'Tonga', code: '776'},
        {name: 'Trinidad and Tobago', code: '780'},
        {name: 'Tunisia', code: '788'},
        {name: 'Turkey', code: '792'},
        {name: 'Turkmenistan', code: '795'},
        {name: 'Turks and Caicos Islands', code: '796'},
        {name: 'Tuvalu', code: '798'},
        {name: 'Uganda', code: '800'},
        {name: 'Ukraine', code: '804'},
        {name: 'United Arab Emirates', code: '784'},
        {name: 'United Kingdom', code: '826'},
        {name: 'United States Minor Outlying Islands', code: '581'},
        {name: 'United States of America', code: '840'},
        {name: 'Uruguay', code: '858'},
        {name: 'Uzbekistan', code: '860'},
        {name: 'Vanuatu', code: '548'},
        {name: 'Venezuela', code: '862'},
        {name: 'Vietnam', code: '704'},
        {name: 'Virgin Islands (British)', code: '092'},
        {name: 'Virgin Islands (U.S.)', code: '850'},
        {name: 'Wallis and Futuna', code: '876'},
        {name: 'Western Sahara', code: '732'},
        {name: 'Yemen', code: '887'},
        {name: 'Zambia', code: '894'},
        {name: 'Zimbabwe', code: '716'},
    ];


}

const Const = new Constants();
export default Const;
