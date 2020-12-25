// @flow

export interface APIConstantsInterface {
    NOTIFICATIONS_CLEAR_FUNCTIONS: {
        CLEAR_SPECIFIC_NOTIFICATION: string,
        CLEAR_ALL_USER_NOTIFICATIONS: string,
        CLEAR_ALL_DEVICES_NOTIFICATIONS: string
    };

    API_URL_TYPES: {
        CONSUMER: string,
        OTP: string,
        AUTH: string,
        WALLET: string,
        NOTIFICATIONS: string,
        TRANSFERS: string,
    },
    TRANSACTIONS_SIGNS: {
        DEBIT: string,
        CREDIT: string,
    }
}
