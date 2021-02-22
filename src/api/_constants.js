// @flow
import Env from '../../env';

class Constants {
    constructor(): * {
    };

    API_URLS = {
        WALLET_CORE_API: Env.base_url_1,
        WALLET_OTP_API: Env.base_url_1,
        WALLET_CONSUMER_API: Env.base_url_1,
        WALLET_AUTH_API: Env.base_url_1,
        WALLET_WALLET_API: Env.base_url_1,
        WALLET_NOTIFICATIONS_API: Env.base_url_1,
        WALLET_TRANSFERS_API: Env.base_url_1,
        WALLET_TOPUP_API: Env.base_url_2,
        WALLET_GENERAL_API: Env.base_url_2,
        STRAPI_API: Env.strapi_url,
    };

    NOTIFICATIONS_CLEAR_FUNCTIONS = {
        CLEAR_SPECIFIC_NOTIFICATION: '0001',
        CLEAR_ALL_USER_NOTIFICATIONS: '0002',
        CLEAR_ALL_DEVICES_NOTIFICATIONS: '0003',
    };

    API_URL_TYPES = {
        CONSUMER: 'consumer',
        OTP: 'otp',
        AUTH: 'authentication',
        WALLET: 'wallet',
        NOTIFICATIONS: 'notifications',
        TRANSFERS: 'transfers',
        TOP_UP: 'top-up',
        GENERAL: 'general',
        STRAPI: 'strapi',
    };
    TRANSACTIONS_SIGNS = {
        DEBIT: 'DEBIT',
        CREDIT: 'CREDIT',
    };
    REQUEST_MONEY_UPDATE_DETAILS_ACTIONS = {
        APPROVE: 'APPROVE',
        CANCEL: 'CANCEL',
        REJECT: 'REJECT',
    };
    REQUEST_MONEY_LIST_USER_ROLE = {
        RECEIVER: 'RECEIVER',
        REQUESTER: 'REQUESTER',
    };
    REQUEST_MONEY_LIST_STATUSES = {
        CANCELLED: 'CANCELLED',
        EXPIRED: 'EXPIRED',
        REJECTED: 'REJECTED',
        REQUESTED: 'REQUESTED',
    };
    BENEFICIARIES_TYPE = {
        LOCAL: 'LocalBeneficiary',
    };

    BENEFICIARIES_STATUS: {
        ACTIVE: 'Active',
        IN_ACTIVE: 'Inactive'
    };

    HELP_CENTER_CHANNELS = {
        CONSUMER: Env.consumer_help_center_channel,
    };

    NOTIFICATION_RELATION_TYPES = {
        PARTY_ID: 'PARTY_ID',
        WALLET_NUM: 'WALLET_NUMBER',
        TERM_ID: 'TERMINAL_ID',
    };

    NOTIFICATION_MANAGE_MODE = {
        ALL: 'A',
        SINGLE: 'S',
    };

    INITIATE_ABSHER_RES_STATUS: {
        CONFIRMATION_PENDING: '001',
        VERIFICATION_FAILED: '002',
        NO_NEED_VERIFICATION: '003',
        NOT_ALLOWED_TO_CHANGE_MOBILE: '004'
    };

    CONFIRM_ABSHER_RES_STATUS: {
        SUCCESS: '001',
        FAILED: '002',
    };

    EXECUTE_ARB_RES_STATUS: {
        CONFIRMATION_PENDING: '001',
        VERIFICATION_FAILED: '002',
        NO_NEED_VERIFICATION: '003',
        NOT_ALLOWED_TO_CHANGE_MOBILE: '004'
    };

    VALIDATE_CHANGE_MOBILE_RULES: {
        ALLOWED: 'ALLOWED',
        NOT_ALLOWED: 'NOT_ALLOWED',
        VERIFICATION_REQUIRED: 'VERIFICATION_REQUIRED',
    }
}

module.exports = new Constants();
