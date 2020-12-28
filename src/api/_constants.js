// @flow
class Constants {
    constructor(): * {
    }

    API_URLS = {
        WALLET_CORE_API: 'http://176.98.33.78/walletapp/api',
        WALLET_OTP_API: 'http://176.98.33.78/walletapp/api',
        WALLET_CONSUMER_API: 'http://176.98.33.78/walletapp/api',
        WALLET_AUTH_API: 'http://176.98.33.78/walletapp/api',
        WALLET_WALLET_API: 'http://176.98.33.78/walletapp/api',
        WALLET_NOTIFICATIONS_API: 'http://176.98.33.78/walletapp/api',
        WALLET_TRANSFERS_API: 'http://176.98.33.78/walletapp/api',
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
    };
    TRANSACTIONS_SIGNS = {
        DEBIT: 'debit',
        CREDIT: 'credit',
    };
    REQUEST_MONEY_UPDATE_DETAILS_ACTIONS = {
        APPROVE: 'APPROVE',
        CANCEL: 'CANCEL',
        REJECT: 'REJECT',
    };
    REQUEST_MONEY_LIST_USER_ROLE = {
        RECEIVER: 'RECEIVE',
        REQUESTER: 'REQUESTER',
    };
    REQUEST_MONEY_LIST_STATUSES = {
        CANCELLED: 'CANCELLED',
        EXPIRED: 'EXPIRED',
        REJECTED: 'REJECTED',
        REQUESTED: 'REQUESTED',
    };
}

module.exports = new Constants();
