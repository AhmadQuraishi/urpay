// @flow
class Constants {
    constructor(): * {
    }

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
}

module.exports = new Constants();
