// @flow

export interface APIConstantsInterface {
  API_URLS: {
    WALLET_CORE_API: string;
    WALLET_OTP_API: string;
    WALLET_CONSUMER_API: string;
    WALLET_AUTH_API: string;
    WALLET_WALLET_API: string;
    WALLET_NOTIFICATIONS_API: string;
    WALLET_TRANSFERS_API: string;
    WALLET_TOPUP_API: string;
    STRAPI_API: string;
    BASE_URL_OPEN_WEATHER: string;
    FOODPICKUP_API: string;
    SADAD_API: string;
    GLOBAL_GIFTS_API: string;
    API_C: string;
  };

  NOTIFICATIONS_CLEAR_FUNCTIONS: {
    CLEAR_SPECIFIC_NOTIFICATION: string;
    CLEAR_ALL_USER_NOTIFICATIONS: string;
    CLEAR_ALL_DEVICES_NOTIFICATIONS: string;
  };

  API_URL_TYPES: {
    CONSUMER: string;
    OTP: string;
    AUTH: string;
    WALLET: string;
    NOTIFICATIONS: string;
    TRANSFERS: string;
    TOP_UP: string;
    GENERAL: string;
    STRAPI: string;
    WEATHER: string;
    FOODPICKUP: string;
    ACCOUNTSTATEMENT: string;
    IBAN_LETTER: string;
    SPLITWISE: string;
    SADAD: string;
    EDIYAH: string;
    OFFER: string;
    FAMILY: string;
    SURVEY: string;
    DONATIONS: string;
    NGO: string;
    ARB: string;
    TADAWUL: string;
    SENDGIFT: string;
    FINANCIALMANAGER: string;
    BASE_FIREBASE_STORAGE_URL: string;
    CONSENT_MANAGEMENT: string;
    OPEN_BANKING_CONSENT: string;
    GLOBAL_GIFTS: string;
    API_C: string;
  };
  TRANSACTIONS_SIGNS: {
    DEBIT: string;
    CREDIT: string;
  };
  REQUEST_MONEY_UPDATE_DETAILS_ACTIONS: {
    APPROVE: string;
    CANCEL: string;
    REJECT: string;
  };
  REQUEST_MONEY_LIST_USER_ROLE: {
    RECEIVER: string;
    REQUESTER: string;
  };
  REQUEST_MONEY_LIST_STATUSES: {
    CANCELLED: string;
    EXPIRED: string;
    REJECTED: string;
    REQUESTED: string;
  };

  WALLET_TO_MERCHANT_VALIDATE_QR_TYPE: {
    STATIC: string;
    DYNAMIC: string;
  };

  BENEFICIARIES_TYPE: {
    LOCAL: string;
    INTERNATIONAL: string;
  };
  BENEFICIARIES_STATUS: {
    ACTIVE: string;
    IN_ACTIVE: string;
  };
  HELP_CENTER_CHANNELS: {
    CONSUMER: string;
  };
  NOTIFICATION_RELATION_TYPES: {
    PARTY_ID: string;
    WALLET_NUM: string;
    TERM_ID: string;
  };

  NOTIFICATION_MANAGE_MODE: {
    ALL: string;
    SINGLE: string;
  };

  INITIATE_ABSHER_RES_STATUS: {
    CONFIRMATION_PENDING: string;
    VERIFICATION_FAILED: string;
    NO_NEED_VERIFICATION: string;
    NOT_ALLOWED_TO_CHANGE_MOBILE: string;
  };

  CONFIRM_ABSHER_RES_STATUS: {
    SUCCESS: string;
    FAILED: string;
  };

  EXECUTE_ARB_RES_STATUS: {
    SUCCESS: string;
    FAILED: string;
    NO_NEED_VERIFICATION: string;
    NOT_ALLOWED_TO_CHANGE_MOBILE: string;
  };

  VALIDATE_CHANGE_MOBILE_RULES: {
    ALLOWED: string;
    NOT_ALLOWED: string;
    VERIFICATION_REQUIRED: string;
    VERIFICATION_REQUIRED_BY_PARENT: string;
  };

  CREDIT_CARD_TYPES: {
    Multicurrency_Card: string;
    Classic_Prepaid: string;
  };

  CARDS_PRODUCTS: {
    VISA_PLATINUM_MULTI_CURRENCY: string;
    VISA_PREPAID_STANDARD: string;
    MADA_STANDARD: string;
  };
  CARDS_TYPE: {
    DIGITAL: string;
    PLASTIC: string;
  };
  CARDS_ADDRESS_ROLE: {
    DEFAULT: number;
    OTHER: number;
  };
  CARDS_FEE_CODES: {
    ISSUE_NEW_CARD: string;
    REPLACE_DAMAGE: string;
    REPLACE_LOST: string;
    CARD_ACTIVATION: string;
    ANNUAL_FEE: string;
  };
  CREDIT_TRANSACTIONS_SIGNS: {
    DEBIT: string;
    CREDIT: string;
  };

  MONEYGRAM_DELIVERY_OPTIONS: {
    WILL_CALL: 'WILL_CALL';
    HDS_USD: 'HDS_USD';
    HDS_LOCAL: 'HDS_LOCAL';
    HOME_DELIVERY: 'HOME_DELIVERY';
    CARD_DEPOSIT: 'CARD_DEPOSIT';
    BANK_DEPOSIT: 'BANK_DEPOSIT';
    OTHER: 'OTHER';
  };
  MONEYGRAM_FIELDS_VISIBILITY: {
    REQUIRED: 'REQ';
    OPTIONAL: 'OPT';
  };

  MONEYGRAM_SENDER_USAGE: {
    BUSINESS_RELATED: string;
    CHARITY_SUPPORT: string;
    FAMILY_FRIENDS_SUPPORT: string;
    THIRD_PARTY: string;
  };

  MONEYGRAM_DATA_TYPES: {
    BOOLEAN: 'boolean';
    STRING: 'string';
    INT: 'int';
    DEC: 'decimal';
    DATE: 'date';
    DATE_TIME: 'datetime';
    TIME: 'time';
    TEXT: 'text';
    COUNTRY_CODE: 'cntrycode';
    LOV: 'enum';
    BOOLEAN_STRING: 'stringbool';
  };
  SADADMOI_DATA_TYPES: {
    INT: 'NUMERIC';
    DEC: 'NUMERIC';
    DATEHIJRI: 'DATE_HIJRI';
    DATE: 'DATE';
    LIST: 'LIST';
  };
}
