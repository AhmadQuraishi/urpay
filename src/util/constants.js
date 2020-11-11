// @flow

class Constants {
    PAYMENT_GW_PASS = 'I1cA#N89Y!cc#8q';
    PAYMENT_GW_KEY = '02736708588002736708588002736708';
    PAYMENT_GW_TRNS_ID = 'QZtIfHtn233I17a';
    PAYMENT_GW_IV = 'PGKEYENCDECIVSPC';
    PAYMENT_HOST_URL = 'https://securepayments.alrajhibank.com.sa/pg/payment/hosted.htm';
    COUNTRY_CODE = '05';

    WALLET_TYPES_CONSUMER = 'C';
    WALLET_TYPES_MERCHANT = 'M';

    ASYNC_STORAGE_KEYS = {
        SECURITY_TOKEN: 'securityToken',
        DEVICE_TOKEN: 'deviceToken',
        IS_LOGGED_IN: "isLoggedIn",
        NAME: 'name',
        IMG: 'img',
        BIO: 'bio',
        IS_FIRST_TIME_OPEN: 'isFirstTimeOpen'
    }

    constructor(): * {
    }
}

module.exports = new Constants();
