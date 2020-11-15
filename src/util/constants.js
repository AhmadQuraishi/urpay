// @flow

import {ScrollView} from "react-native";
import React from "react";

export class Constants {
    PAYMENT_GW_PASS = 'I1cA#N89Y!cc#8q';
    PAYMENT_GW_KEY = '02736708588002736708588002736708';
    PAYMENT_GW_TRNS_ID = 'QZtIfHtn233I17a';
    PAYMENT_GW_IV = 'PGKEYENCDECIVSPC';
    PAYMENT_HOST_URL = 'https://securepayments.alrajhibank.com.sa/pg/payment/hosted.htm';

    COUNTRY_CODE = '05';
    CURRENCY = 'SAR';

    WALLET_TYPES_CONSUMER = 'C';
    WALLET_TYPES_MERCHANT = 'M';

    NATIONAL_ID_TYPE = 'NAT';
    IQAMA_ID_TYPE = 'IQA';

    INCOME_RANGE = [
        {value: 1, label: 'SAR 2,000 and below'},
        {value: 2, label: 'SAR 2,000 to 5,000'},
        {value: 3, label: 'SAR 5,000 to 10,000'},
        {value: 4, label: 'SAR 10,000 to 20,000'},
        {value: 5, label: 'SAR 20,000 and above'},
    ];

    BASIC_INCOME_SOURCE = [
        {value: 1, label: 'Salary'},
        {value: 2, label: 'Savings'},
        {value: 3, label: 'Government payments'},
        {value: 4, label: 'Inheritance'},
        {value: 5, label: 'Other'},
    ]

    JOB_CATEGORIES = [
        {value: 1, label: 'Advisor'},
        {value: 2, label: 'Announcer of the prayer'},
        {value: 3, label: 'Announcer'},
        {value: 4, label: 'Artist'},
        {value: 5, label: 'Attorney at law'},
        {value: 6, label: 'Accountant'},
        {value: 7, label: 'Administration'},
    ]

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
