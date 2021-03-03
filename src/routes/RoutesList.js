// @flow


export const PrivateRoutes = {
    DASHBOARD: {
        DASHBOARD: 'dashboard',
        PROFILE: 'Profile',
        TOP_UP_LIST: 'TopupList',
        TOP_UP_ENTER_AMOUNT: 'TopupEnterAmount',
        TOP_CARD_MANAGEMENT: 'TopupCardManage',
        TOP_UP_SUCCESS: 'TopupSuccess',
        PROFILE_KYC: 'ProfileKYC',
        NOTIFICATIONS: 'Notification',
        SEND_MONEY: 'SendMoney',
        SEND_MONEY_ADD_BENEFICIARY: 'SendMoney_AddBeneficiary',
        SEND_MONEY_ADD_BENEFICIARY_CONFIRM: 'addBeneficiary_confirm',
        SEND_MONEY_ADD_BENEFICIARY_CONFIRM_OTP: 'addBeneficiary_confirm_otp',
        SEND_MONEY_ADD_BENEFICIARY_CONFIRM_SUCCESS: 'addBeneficiary_confirm_success',
        VERIFICATIONS_LIST: 'VerificationsList',
        ABSHER_VERIFICATION_OTP: 'Registration_AbsherVerification_OTP',
        REQUEST_MONEY: 'RequestMoney',
        TRANSACTIONS_LIST: 'TransactionsList',
        TRANSACTION_DETAILS: 'TransactionsDetails',
        CAMERA_SCAN: 'CameraScan',
        SPLIT_BILL: 'SplitBill',
        PROFILE_MANAGE_DEVICES: 'ProfileManageDevices',
    },
    CARDS: {
        CARDS_LIST: "Cards", ADD_NEW: "addNewCard",
        ADD_NEW_SELECT_THEME: "card_select_theme",
        ADD_NEW_ADDRESS: "add_new_address",
        CHANGE_PIN: "change_pin",
        CHANGE_PIN_OTP: "change_pin_otp",
        CHANGE_PIN_NEW_PASSCODE: "change_pin_new_passcode",
        CHANGE_PIN_OLD_PASSCODE: "change_pin_old_passcode",
        CHANGE_PIN_PASSCODE_CONFIRM: "Registration_ConfirmPasscode",
        CHANGE_PIN_PASSCODE_SUCCESS: "change_pin_success",
        CANCEL_CARD: "cancel_card",
        LOCK_CARD: "",
    },
    REQUEST_MONEY: {
        REQUEST: 'requestMoney',
        LIST: 'requestsList',
        DETAILS: 'requestMoneyDetails',
        BULK_REQUEST: 'bulkRequest',
    },
};
export const PublicRoutes = {
    AUTHENTICATION: {
        LOGIN: 'Login',
        LOGIN_OTP: 'Login_OTP',
        LOGIN_PASSCODE: 'Login_Passcode',
        REGISTRATION: 'Registration',
        REGISTRATION_OTP: 'Registration_OTP',
        REGISTRATION_PASSCODE: 'Registration_Passcode',
        REGISTRATION_PASSCODE_CONFIRM: 'Registration_ConfirmPasscode',
        REGISTRATION_KYC: 'Registration_KYC',
    },
};
