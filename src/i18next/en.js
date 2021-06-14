import {Util} from '../util';
import {View} from 'react-native';
import i18n from './i18n';

export const en = {
  general: {
    cardHolderName: 'Card Holder Name',
    cardName: 'Card Name',
    cardNumber: 'Card Number',
    expirationDate: 'Expiration Date',
    cvv: 'CVV',
    renewsOn: 'Renews On',
    cashBackEarned: 'CashBack Earned',
    cancelCard: 'Cancel Card',
    lockCard: 'Lock Card',
    changePin: 'Change Pin',
    cardInformation: 'Card Information',
    mobile: 'Mobile',
    id: 'ID',
    cancel: 'Cancel',
    yes: 'Yes',
    ok: 'Ok',
    enableBiometric: 'Enable Biometrics\n(Face ID / Fingerprint)',
    allowNotifications: 'Allow Push Notifications',
    scanQRCode: 'Scan QR Code',
    enable: 'Enable',
    logout: 'Logout',
    done: 'Done',
    helloThere: 'Hello There!',
    hala: 'Hala',
    sar: 'SAR',
    urPay: 'UR Pay',
    newTrans: 'New Transfer',
    newMoneyReq: 'New Money Request',
    changeLanguage: 'Change Language',
    comingSoon: 'Coming soon!',
    resend: 'Resend',
    sendMoney: 'Send Money',
    scanQR: 'QR Payment',
    requestMoney: 'Request Money',
    billPayment: 'Bill Payment',
    governmentPayment: 'Government Payment',
    noRecordFound: 'No Record Found',
    biometricLogin: 'Login to URPay',
    showMyQrCode: 'Show my QR Code',
    home: 'Home',
    cards: 'Cards',
    payments: 'Payments',
    marketPlace: 'MarketPlace',
    more: 'More',
    requestList: 'Request List',
    transactionsList: 'Transactions List',
    accounts: 'Account',
    cashWithdraw: 'Cash With Draw',
    locator: 'Locator',
    help_support: 'Help & Support',
    share: 'Share',
    contactPermission: 'Access to Contacts',
    settings: 'Settings',
    submit: 'Submit',
    month: 'month',
    version: 'Version',
    build: 'Build',
    cameraPerm: 'Camera Permission',
    getStarted: 'Get Started',
    viewAll: 'View All',
    notifications: 'Notifications',
    purposeOfTransfer: 'Purpose of Transfer',
    youPay: 'You Pay',
    theyPay: 'They Pay',
    enterAmt: 'Enter Amount',
    perMonth: 'Month',
    paymentControl: 'Payment Control',
    personalizeLimits: 'Personalize limits & security preferences',
    security: 'SECURITY',
    managment: 'MANAGMENT',
    split: 'Split',
    skip: 'Skip',
    urPayCards: 'URPay Cards',
    benefits: 'Benefits',
    confirm: 'Confirm',
    cashWithdrawal: 'Cash Withdrawal',
    scanCard: 'Scan Your Card',
    mg_cancel: 'Cancel',
    pleaseSelect: 'Please Select',
    pleaseEnter: 'Please Enter',
    chat: 'Chat',
    close: 'Close',
    purposeOfTransferLOV: {
      personal_transfer: 'Personal Transfer to Individual',
      transfer_to_family: 'Transfer to Family or Friends',
      labor_working_individual: 'Labor Working for Individual',
      travel: 'Travel',
    },
    relation_ship_lov: {
      my_own: 'My Own',
      my_family: 'My Family',
      my_friend: 'My Friend',
      service_provider: 'Service Provider',
      other: 'Other',
    },
    transactionRequestType: {
      PAY: 'PAY WALLET',
      PAY_WALLET: 'PAY WALLET',
      PAY_STATIC_QR: 'PAY STATIC QR',
      PAY_DYNAMIC_QR: 'PAY DYNAMIC QR',
      PAY_MOBILE: 'PAY MOBILE',
      CIN_CARD_VISA: 'CIN CARD VISA',
      CIN_CARD_MASTER: 'CIN CARD MASTER',
      CIN_CARD_MADA: 'CIN CARD MADA',
      CIN_APPLEPAY: 'CIN APPLEPAY',
      CIN_LOYALTY: 'CIN LOYALTY POINTS',
      COUT_SARIE: 'COUT SARIE',
      COUT_BANK: 'COUT BANK',
      COUT_SARIE_EXPRESS: 'COUT SARIE EXPRESS',
      CIN_BANK: 'CIN BANK',
      CIN_SARIE: 'Incoming Local Transfer',
      PAY_MONEY_GRAM: 'Money Gram',
      PAY_MONEY_GRAM_REVERSAL: 'PAY MONEY GRAM REVERSAL',
      CONSUMER_MONEY_REQUEST: 'CONSUMER MONEY REQUEST',
      MERCHANT_PAYMENT_REQUEST: 'MERCHANT PAYMENT REQUEST',
      SEND_MONEY: 'SEND MONEY',
      COUT_BANK_ACCOUNT: 'COUT BANK ACCOUNT',
      PARTNER: 'PARTNER',
      PAY_MERCHANT_QR: 'Merchant QR Payment',
      MERCHANT_REFUND: 'Merchant Refund',
      DEFAULT_CARD_ISSUANCE: 'DEFAULT',
      PLATINUM_CARD_ISSUANCE: 'PLATINUM',
      CLASSIC_CARD_ISSUANCE: 'CLASSIC',
      CARD_LOADING: 'CARD LOADING',
      CARD_UNLOAD: 'CARD UNLOAD',
      MERCHANT_PAYOUT: 'MERCHANT PAYOUT',
    },
    messages: {
      1: 'This field is required',
      2: 'Set your biometrics for easier future login',
      3: 'We are not able to read your credentials from keychain',
      4: 'To know about your transactions\nand latest offers',
      5: 'Are you sure you want to logout?',
      6: 'Wrong QR Code',
      7: 'Copied to clipboard',
      8: 'Are you sure you want to change the language. The application will restart',
      9: 'We are working hard to deliver exciting new features.',
      10: 'No records found in this list',
      11: 'Enable access to your contacts for a better experience with friends',
      12: 'The session has been expired',
      13: 'Enable access to your camera for a better experience. ',
      14: 'Please enter a valid mobile number',
      15: 'Please enter a valid id',
      16: 'Please enter a valid email',
      17: 'Please enter a valid expiry date',
      18: 'Enter correct CVV',
      19: 'For a richer and more secure experience we have enabled notifications on this device',
      20: 'For a richer and more secure experience please enable the notifications on this device',
      21: 'Card number must be at least 16 digits',
      22: 'Device has been removed',
      23: 'Limit characters {{limit}}',
    },
  },
  dashboard: {
    goodMorning: 'Good Morning',
    hello: 'Hello there!',
    addMoney: 'Transfer',
    sendMoney: 'Send Money',
    requestMoney: 'Request Money',
    billPayment: 'Bill Payment',
    marketPlace: 'Market Place',
    cards: 'Cards',
    governmentPayment: 'Government Payment',
    seeAll: 'See All',
    quickTransfer: 'Quick Transfers',
    addAmount: 'Add Money',
    currentBalance: 'Current Balance',
    withdrawal: 'Withdrawal',
    transfers: 'Transfers',
    lastTxn: 'Recent Transactions',
    enable: 'Enable',
    dismiss: 'Dismiss',
    messages: {
      1: 'For a richer and more secure experience, please enable push notifications on this device.',
    },
  },
  helpCenter: {
    helpCenter: 'Help Center',
    search: 'Search',
    categories: 'CATEGORIES',
    articles: 'ARTICLES',
    videos: 'VIDEOS',
    FAQ: 'FAQ',
    sendreq: 'Send Request',
    callUs: 'Call Us',
    whatsapp: 'WhatsApp',
    messages: {
      1: 'We are here to help you',
      2: 'MOST ASKED QUESTIONS',
      3: 'Ways to reach',
    },
  },
  KYC: {
    KYC: 'KYC',
    email: 'Email Address',
    incomeRange: 'Income Range',
    basicIncomeSource: 'Basic Income Source',
    additionalIncomeSource: 'additional Income Source',
    employer: 'Employer',
    jobCategory: 'Job Category',
    jobTitle: 'Job Title',
    pleaseEnter: 'Please Enter',
    pleaseSelect: 'Please Select',
    cancel: 'Cancel',
    submit: 'Submit',
    messages: {
      1: 'KYC has been updated successfully',
    },
  },
  loginWithCamera: {
    more: 'More',
    forgetMe: 'Forget Me',
    helloThere: 'Hello There!',
  },
  dateSelectionPage: {
    day: 'DD',
    month: 'MM',
    year: 'YYYY',
  },
  topUp: {
    addNewCard: 'Add New Card',
    remaining: 'Remaining',
    max: 'Max',
    transactionLimit: 'Transaction Limit',
    remainingThisMonth: 'Remaining This Month',
    currentBalance: 'Current Balance',
    includeFees: 'Include transfer fees',
    topupPayment: 'Top up payment',
    method: 'Method',
    debitCredit: 'Debit/Credit Card',
    availableIn: 'Available In',
    instant: 'Instant',
    amount: 'Amount',
    swipeToConfirm: 'Swipe To Confirm',
    enterAmt: 'Enter Amount',
    addMoney: 'Add Money',
    myAlrajhiAccount: 'My Alrajhi Account',
    myAlrajhiAccount_description:
      'Add Money to your wallet via your Alrajhi Account',
    applePay: 'Apple Pay',
    applePay_description: 'Add Money to your wallet via Apple Pay',
    cards: 'Debit / Credit Card',
    cards_description: 'No fee, quick and easy steps!',
    bankTransfer: 'Bank Transfer',
    bankTransfer_description:
      'Transfer money from your Bank account to your wallet',
    applePayProductLabel: 'Top UP AMOUNT',
    receiverName: 'Receiver Name',
    iban: 'IBAN',
    bankAccountNumber: 'Bank Account Number',
    noCardAvailable: 'No Card Available',
    sadad: 'SADAD',
    sadad_description:
      'Fund your wallet using your preferred bank through the SADAD service.',
    loyaltyCashback: 'Loyalty Cashback',
    loyaltyCashback_description:
      'Fund your wallet by redeeming your loyalty points.',
    voucher: 'Voucher',
    voucher_description: 'Fund your wallet using a gift voucher.',
    fees: 'FEES',
    vat: 'VAT',
    messages: {
      1: 'Your TopUp in the amount',
      2: 'User closed MicroSite',
      3: 'Add Money by one of the following methods:',
      4: 'Not able to generate Apple Pay Payment',
      5: 'Card type is not supported',
      6: 'Select Amount',
    },
  },
  sendMoney: {
    sendMoney: 'Send Money',
    requestMoney: 'Request Money',
    addNewBen: 'Add new Beneficiary',
    yourContacts: 'YOUR CONTACTS',
    notFound: 'Not in the list',
    foundInURPay: 'URPAY CUSTOMER',
    notFoundInURPay: 'INVITE OR SEND MONEY',
    syncingContacts: 'Syncing Contacts',
  },
  moneyGram: {
    exchangeRate: 'Exchange Rate',
    promoCode: 'Promo Code',
    reason: 'Reason',
    optional: 'Optional',
    note: 'Note',
    termsAndConditions: 'Terms & Conditions',
    youSend: 'You Send',
    theyGet: 'They Get',
    agree: 'I agree to the',
    confirm: 'Confirm',
    NO_RCV_LOC: 'The receiver could not find any location near by',
    WRONG_SERVICE: 'Incorrect delivery option',
    INCORRECT_AMT: 'Wrong amount',
    PURPOSE_OF_TRANSFER: {
      BUSINESS_EXPENSE: 'BUSINESS EXPENSE',
      DONATION: 'DONATION',
      EDUCATION_TRAIN: 'EDUCATION TRAIN',
      GIFT: 'GIFT',
      INVEST_SAVING: 'INVEST SAVING',
      LEGAL_OBLIGATION: 'LEGAL OBLIGATION',
      LOAN: 'LOAN',
      TRAVEL_EXPENSES: 'TRAVEL EXPENSES',
      BILLS: 'BILLS',
      FOOD: 'FOOD',
      MEDICAL: 'MEDICAL',
      PURCHASE_GOODS: 'PURCHASE GOODS',
      SALARY: 'SALARY',
      I_DO_NOT_KNOW: 'I DO NOT KNOW',
    },
    INTENDED_USE: {
      BUSINESS_RELATED: 'BUSINESS RELATED',
      CHARITY_SUPPORT: 'CHARITY SUPPORT',
      FAMILY_FRIENDS_SUPPORT: 'FAMILY FRIENDS SUPPORT',
      THIRD_PARTY: 'THIRD PARTY',
    },
    OCCUPATION_OPTIONS: {
      ADMIN: 'ADMIN',
      AGRICULTURE: 'AGRICULTURE',
      AUTOMOTIVE_SALES: 'AUTOMOTIVE SALES',
      BANKING: 'BANKING',
      CLERGY: 'CLERGY',
      COMPUTER: 'COMPUTER',
      CUSTOMER_CARE: 'CUSTOMER CARE',
      EDUCATION: 'EDUCATION',
      ENGINEER: 'ENGINEER',
      FACTORY: 'FACTORY',
      HEALTH_SERVICES: 'HEALTH SERVICES',
      PUBLIC_OFFICIAL: 'PUBLIC OFFICIAL',
      RESTAURANT: 'RESTAURANT',
      RETIRED: 'RETIRED',
      STUDENT: 'STUDENT',
      UNEMPLOYED: 'UNEMPLOYED',
      CONSULTING: 'CONSULTING',
      ENTERTAINMENT: 'ENTERTAINMENT',
      EXECUTIVE: 'EXECUTIVE',
      EXPLICIT_SERVICES: 'EXPLICIT SERVICES',
      HUMAN_RESOURCES: 'HUMAN RESOURCES',
      LEGAL: 'LEGAL',
      PERSONAL_SERVICES: 'PERSONAL SERVICES',
      SPORT: 'SPORT',
      ENTREPRENEUR: 'ENTREPRENEUR',
    },
  },
  contacts: {
    contactName: 'Account Holder Name',
    bankName: 'Bank Name',
    iban: 'IBAN',
    sendMoney: 'Send Money',
    delete: 'Delete',
    details: 'Details',
  },
  limit: {
    groupIncome: 'Group Incoming',
    groupOutgoing: 'Group outgoing',
    totalIn: 'Total wallet incoming',
    totalOut: 'Total wallet outgoing',
    messages: {
      1: 'For security & regulatory purpose we have defined the following monthly limits for this type of transactions',
    },
  },
  transfer: {
    confirm: 'Confirm',
    payment: 'Payment',
    sendMoneyTo: 'Send Money To',
    requestMoneyFrom: 'Request Money From',
    from: 'From',
    to: 'TO',
    selectedAccount: 'Selected Account',
    availableIn: 'Available In',
    instant: 'Instant',
    transferAmt: 'Transfer Amount',
    fee: 'Fee',
    vat: 'VAT',
    totalAmt: 'Total Amount',
    account: 'Account',
    notUrPayCustomer: 'Confirmation',
    yes: 'Yes',
    no: 'No',
    share: 'Share',
    done: 'Done',
    all: 'All',
    today: 'Today',
    yesterday: 'Yesterday',
    last7Days: 'Last 7 days',
    dateRange: 'Date Range',
    splitBill: 'Split Bill',
    service: 'Service',
    paymentRequest: 'Payment Request',
    messages: {
      1: 'Your transfer in the amount',
      2: 'The recipient is not a URPay customer. The amount will be deducted from your wallet and reserved for 2 working days unless claimed by recipient.',
      3: "The number entered doesn't belong to URPay customer. Would you like to proceed by sending a request",
      4: 'Your money request in the amount',
      5: 'Your card request has been submitted successfully. You are on your way to richer banking experience.',
      6: 'Your transfer with ID',
    },
  },
  successPage: {
    //Pages_SuccessPage.js
    wasSuccessful: 'was successful',
    wasSuccessful2: 'was successfully added',
  },
  profile: {
    profile: 'PROFILE',
    security: 'SECURITY',
    personalInformation: 'Personal Information',
    myPreferences: 'My Preferences',
    location: 'Location',
    notification: 'Notification',
    biometricAuth: 'Biometric Authentication',
    qrPayment: 'QR Payment',
    nfcPayments: 'NFC Payments',
    enableBeforeLogin: 'Enable before login',
    privacy: 'PRIVACY',
    showName: 'Show Name For Others',
    showProfilePic: 'Show Profile Picture',
    walletBenefits: 'Limits',
    walletBenefitsTitle: 'Wallet Benefits',
    perTxn: 'transaction',
    yourLimits: 'Your Limits',
    manageDevices: 'Manage Devices',
    remove: 'Remove',
    loggedInDevices: 'Logged In Devices',
    mangeCards: 'Manage Cards',
    messages: {
      1: 'Not able to get devices list',
      2: 'Device has been removed successfully',
      3: 'Card has been saved successfully',
      4: 'Card has been deleted',
      5: 'Are you sure you want to remove',
      6: 'Card has been set primary',
      7: 'Card has been updated successfully',
    },
  },
  authentication: {
    login: 'Login',
    passcode: 'PASSCODE',
    mobile: 'Mobile',
    id: 'ID',
    next: 'Next',
    signUp: 'SIGN UP',
    getStarted: 'Get Started',
    cancel: 'Cancel',
    verificationCode: 'VERIFICATION CODE',
    option: 'Option',
    verifyNow: 'Verify Now',
    no: 'No',
    absherVerification: 'Absher Verification',
    arbVerification: 'ARB Verification',
    dateOfBirth: 'Date of Birth',
    expiryDate: 'Expiry Date',
    resend: 'Resend',
    enableBio: 'Enable Biometric',
    lightBenefit: 'Light Benefit',
    fullBenefit: 'Full Benefit',
    forgotPassword: 'Did you forget your password?',
    cancelChangeMobileAlertTitle: 'Confirmation',
    messages: {
      1: "You don't have an account?",
      2: 'User is not registered',
      3: 'Please enter the code you received on your mobile',
      4: 'Please enter your passcode',
      5: 'User is already registered',
      6: 'Al Rajhi Customer Verification',
      7: 'Verify your account by Alrajhi to get full privilege',
      8: 'ABSHER Verification',
      9: 'Verify your account using Absher to get full privilege',
      10: 'Yakeen Verification',
      11: 'Verify your account using Yakeen to get full privilege',
      12: 'Please enter your date of birth',
      13: 'Your are verified successfully using Yakeen',
      14: 'You are verified successfully',
      15: 'Please verify your ID using one of below options',
      16: 'OTP has been sent successfully',
      17: 'Not able to get update consumer information',
      18: 'You have been verified as an AlRajhi Bank customer',
      19: 'Please enter your id expiry date (in Hijri)',
      20: 'Biometric is disabled on this device. Please enable the biometric from settings to be able to use this feature',
      21: 'The passcode should not be in sequence or consecutive',
      22: 'The passcode is not matched',
      23: 'Enter New Passcode',
      24: 'Did you forget your passcode?',
      25: 'Passcode successfully updated',
      26: 'please enter the value',
      27: 'Are you sure you want to cancel updating your mobile number?',
      28: 'Verify your ID in order to update your mobile number',
    },
  },
  beneficiaries: {
    newTrans: 'New Transfer',
    otherBanks: 'Other Banks',
    local: 'Local',
    international: 'International',
    next: 'Next',
    pleaseEnter: 'Please Enter',
    pleaseSelect: 'Please Select',
    relationsShip: 'Relationship',
    fullName: 'Full Name',
    lastName: 'Last Name',
    firstName: 'First Name',
    nickname: 'Nickname',
    phoneCode: 'Phone Country Code',
    countryCode: 'Country Code',
    mobile: 'Mobile',
    bankCode: 'Bank Code',
    iban: 'IBAN',
    bankName: 'Bank Name',
    bankAccNum: 'Bank Account Number',
    PurposeOfTrans: 'Purpose of Transaction',
    saveAndSend: 'Save & Send',
    saveAndexit: 'Save & Exit',
    save: 'Save',
    relationship: 'Relationship',
    other: 'Other',
    BANK_DEPOSIT: 'Account Deposit',
    WILL_CALL: '10 Minute Service',
    internationalCreation: {
      country: 'Country',
      currency: 'Currency',
      deliveryOption: 'Delivery Option',
    },
    messages: {
      1: 'Enter full name',
      2: 'Enter the relationship',
      3: 'Your beneficiary with ID',
      4: 'Please enter a valid iban number',
      5: 'Please specify',
      6: 'Your beneficiary with ID',
    },
  },
  requests: {
    requests: 'Requests',
    incomingReq: 'Received',
    outgoingReq: 'Sent',
    approve: 'Approve',
    reject: 'Reject',
    cancel: 'Cancel Money Request',
    cancelButt: 'Cancel',
    comment: 'Comment',
    pleaseEnter: 'Please enter',
    type: 'Type',
    paymentRequest: 'Payment Request',
    category: 'Category',
    sent: 'Sent',
    received: 'Received',
    regNo: 'Reference Number',
    date: 'Date',
    sentTo: 'Sent to',
    receivedFrom: 'Received from',
    amountIn: 'Amount in',
    receivedMobile: 'Received Mobile',
    senderMobile: 'Sender Mobile',
    purposeOfTransfer: 'Purpose of Transfer',
    note: 'Note',
    messages: {
      1: 'You request has been approved successfully',
      2: 'You request has been rejected successfully',
      3: 'You request has been canceled successfully',
    },
  },
  notifications: {
    notifications: 'Notifications',
    youHave: 'You have',
    today: 'today',
    clearAll: 'Clear All',
    yes: 'Yes',
    no: 'No',
    clear: 'Clear',
    messages: {
      1: 'Are you sure you want to clear all the notifications?',
      2: 'All notifications has been cleared successfully',
      3: 'Notification has been deleted successfully',
    },
  },
  transactions: {
    transactions: 'Transactions',
    filters: 'Filters',
    transactionType: 'Transaction Type',
    dateRange: 'DATE RANGE',
    CREDIT: 'Income',
    DEBIT: 'Expense',
    from: 'From',
    to: 'To',
    apply: 'Apply',
    select: 'Select',
    clearAll: 'Clear All',
    search: 'Search',
    all: 'All',
    income: 'Income',
    expense: 'Expense',
    txnDetails: 'Transaction Details',
    sender: 'Sender',
    senderMobile: 'Sender Mobile',
    receiver: 'Receiver',
    receiverMobile: 'Receiver Mobile',
    addMoney: 'Add Money',
    cardEndingWith: 'Card Ending With',
    issueCard: 'Issue Card',
    transaction: 'Transaction',
  },
  splitBill: {
    splitBill: 'Split Bill',
    billDetails: 'Bill Details',
    splitBillBetween: 'Split Bill Between',
    splitEven: 'Split Even',
    byAmt: 'By Amount',
    you: 'You',
    contribution: 'My contribution',
    messages: {
      1: 'Entered amount is grater than transaction amount !',
      2: 'The maximum allowed contacts to select are 10',
    },
  },
  cards: {
    cards: 'Card',
    verificationCode: 'Verification Code',
    oldPinCode: 'Old PIN code',
    newPinCode: 'Enter Card Pin',
    renterNewPincode: 'Re-enter Card Pin',
    lastTransactions: 'Last transactions',
    cancelCard: 'Cancel' + ' Card',
    lockCardTitle: 'Lock ' + 'Card',
    lockCard: 'Lock',
    confirm: 'Confirm',
    availableLimit: 'Available Limit',
    unlockCard: 'Unlock',
    unlockCardTitle: 'Un-Lock ' + 'Card',
    cardInfo: 'Card Information',
    autoFund: 'Automatic Funding',
    autoFundTitle: 'Auto-funding',
    dispute: 'Dispute',
    selectedCard: 'Selected Card',
    disputeTransaction: 'Dispute Transactions',
    disputeReason: 'Dispute Reason',
    disputedDescription: 'Disputed Description',
    enablingAutoFunding: 'Enabling Auto Funding',
    disputeList: 'Dispute List',
    lock: 'Lock',
    unlock: 'UnLock',
    myWallet: 'My Wallet',
    cardWallet: 'Card Wallet',
    exchangeCurr: 'Exchange Currency',
    TransferTo: 'Transfer To',
    TransferFrom: 'Transfer From',
    TransferIn: 'Transfer In',
    TransferOut: 'Transfer Out',
    walletToWallet: 'Wallet to Wallet Transfer',
    selectCardWallet: 'Select card wallet',
    countries: 'Countries',
    paymentControl: 'Payment Control',
    cardStatus: 'Card Status',
    cancelReason: 'Cancellation Reason',
    messages: {
      1: 'Please enter the code sent to mobile number',
      2: 'Please set your 4 digit pin code',
      3: 'Please re-enter your 4 digit pin code',
      4:
        'Customer should not disclose PIN to any-body,including to bank officials. Customers should change the PIN' +
        ' at regular intervals',
      5: 'Please enter your old 4 digit pin code',
      6: 'Your Pin Code has been changed successfully',
      7: 'Are You Sure?',
      8: 'Locking your card will block all transactions from being executed. You may unlock the card later',
      9: 'Cancelling your card is irreversible and will prevent you from performing any transaction in the future. A new card will need to be issued if required',
      10: 'Ensure you always have sufficient funds in your foreign currency wallet by enabling your main SAR wallet as a backup.',
      11: 'Please enter the dispute reason',
      12: 'Please enter the dispute description',
      13: 'Make your purchases in stores and in apps without swiping your card and shipping details. Add a new card and enjoy a better experience!',
      14: 'Please select a destination  wallet different from the source wallet.',
      15: 'Amount entered is more than the available balance',
      16:
        'By submit a dispute, I acknowledge and agree on the following:\n' +
        ' \n' +
        '- Resolution period (60-day maximum)\n' +
        '- Wrong dispute fee (SAR 50)',
      17: 'One of the Currencies should be SAR',
      18: 'In case of lack of available funds, a top up will automatically occur from the source account to complete the payment',
      19: 'Helps you manage expenses by deciding where, when and how money is used',
      20: 'The card PIN not match ',
      21: 'Please enter the cancellation reason',
    },
  },
  errorCodes: {
    somethingWrong: 'Something Wrong',
    E000203: 'Maximum balance of 2,000 USD would be exceeded',
    E999996:
      'Technical error while performing the operation, please try again later!',
    E999997:
      'Technical error while performing the operation, please try again later!',
    E999992:
      'Technical error while performing the operation, please try again later!',
    E999999:
      'Technical error while performing the operation, please try again later!',
    E099990: 'User does not exist',
    E099991: 'Session expired',
    E099992: 'Merchant does not exist',
    E099993: 'Preferred Language not found',
    E099994: 'Merchant does not exist',
    E099995: 'User does not exist',
    E099996:
      'Technical error while performing the operation, please try again later!',
    E99997:
      'Technical error while performing the operation, please try again later!',
    //==============================
    E300001:
      'Technical error while performing the operation, please try again later! ',
    E300002:
      'Technical error while performing the operation, please try again later!',
    E300003:
      'Technical error while performing the operation, please try again later!',
    E300004:
      'Technical error while performing the operation, please try again later!',
    E300005:
      'Technical error while performing the operation, please try again later!',
    E300006:
      'Technical error while performing the operation, please try again later!',
    E300007:
      'Technical error while performing the operation, please try again later!',
    E300008:
      'Technical error while performing the operation, please try again later!',
    E300009: 'Invalid OTP Number',
    E300010:
      'Technical error while performing the operation, please try again later!',
    E300011:
      'Technical error while performing the operation, please try again later!',
    E300012:
      'Technical error while performing the operation, please try again later!',
    E300013:
      'Technical error while performing the operation, please try again later!',
    E300014:
      'Technical error while performing the operation, please try again later!d',
    E300015:
      'Technical error while performing the operation, please try again later!',
    E300016:
      'Technical error while performing the operation, please try again later!',
    //==============================
    E430018: 'Wallet account does not exist',
    E430019:
      'Technical error while performing the operation, please try again later!',
    E430020:
      'Technical error while performing the operation, please try again later!',
    E430021:
      'Technical error while performing the operation, please try again later!',
    E430022: 'Invalid Amount',
    E430023:
      'Your wallet is not active, kindly complete customer information to use the wallet.',
    E430025: 'Insufficient balance',
    E430027:
      'Technical error while performing the operation, please try again later!',
    E430028:
      'Technical error while performing the operation, please try again later!',
    E430029:
      'Technical error while performing the operation, please try again later!',
    E430030: 'Amount entered above the allowed limit!',
    E430031:
      'This user can not receive money at the moment, please try again later!',
    E430032: 'Amount entered above the allowed limit',
    E430033: 'Merchant does not exist',
    E430034:
      'Technical error while performing the operation, please try again later!',
    E430035:
      'Technical error while performing the operation, please try again later!',
    E430036: 'This currency is not allowed',
    E430037: 'User does not exist',
    E430038: 'User is not active',
    E430039:
      'Technical error while performing the operation, please try again later!',
    E430040: 'You cannot transfer to yourself',
    E430041:
      'Technical error while performing the operation, please try again later!',
    E430042: 'User is not allowed to perform this action',
    E430043: 'Invalid ID for the given mobile number',
    E430044: 'This Mobile is already registered with another Wallet Account',
    E430045:
      'Technical error while performing the operation, please try again later!',
    E430046: 'This user is already validated before.',
    E430047: 'ID is expired.',
    E430048: 'Invalid Verification Source',
    E430049: 'ID is not validated',
    E430050: 'ID is expired',
    E430051: 'Please enter a valid date',
    E430052: 'User already exists',
    E430053: 'Technical error occurred, please try later!',
    E430054: 'OTP is expired',
    E430055: 'The amount is lower than the allowed limit',
    E430056: 'OTP is locked, please retry after 2 hours',
    E430057: 'New Code has been sent.',
    E430058: 'Incorrect OTP',
    E430059: 'You have reached the maximum allowed number of tries. ',
    E430060:
      'Technical error while performing the operation, please try again later!',
    E430061: 'Invalid ID',
    E430062: 'User already exists',
    E430063: 'Cannot retrieve transaction details',
    E430064:
      'Technical error while performing the operation, please try again later!',
    E430065:
      'Technical error while performing the operation, please try again later!',
    E430066: 'Technical error occurred, please try later!',
    E430067: 'OTP is not verified',
    E430068:
      'Technical error while performing the operation, please try again later!',
    E430102: 'You exceed number of wrong attempts',
    E430093:
      'you have reached to the maximum allowed number of devices, please delink one of your devices in order to be able to link a new device',
    E440001:
      'The entered nickname already exists, please try to enter a new one.',
    E430096: 'The entered date does not match, please enter a valid date',
    E430106: 'You have reached to the maximum number of  cards.',
    E460061: 'Saved Card Already Exists',
    //==============================
    E200888:
      'Technical error while performing the operation, please try again later!',
    E200989:
      'Technical error while performing the operation, please try again later!',
    E200901:
      'Technical error while performing the operation, please try again later!',
    E200959:
      'Technical error while performing the operation, please try again later!',
    E200960:
      'Technical error while performing the operation, please try again later!',
    E200961:
      'Technical error while performing the operation, please try again later!',
    E200962:
      'Technical error while performing the operation, please try again later!',
    E200963:
      'Technical error while performing the operation, please try again later!',
    E200964:
      'Technical error while performing the operation, please try again later!',
    E200965:
      'Technical error while performing the operation, please try again later!',
    E200966:
      'Technical error while performing the operation, please try again later!',
    E200967:
      'Technical error while performing the operation, please try again later!',
    E200968:
      'Technical error while performing the operation, please try again later!',
    E200969:
      'Technical error while performing the operation, please try again later!',
    E200970:
      'Technical error while performing the operation, please try again later!',
    E200971:
      'Technical error while performing the operation, please try again later!',
    E200972:
      'Technical error while performing the operation, please try again later!',
    E200973:
      'Technical error while performing the operation, please try again later!',
    E200974:
      'Technical error while performing the operation, please try again later!',
    E200975:
      'Technical error while performing the operation, please try again later!',
    E200976:
      'Technical error while performing the operation, please try again later!',
    E200977:
      'Technical error while performing the operation, please try again later!',
    E200978:
      'Technical error while performing the operation, please try again later!',
    E200979:
      'Technical error while performing the operation, please try again later!',
    E200980:
      'Technical error while performing the operation, please try again later!',
    E200981:
      'Technical error while performing the operation, please try again later!',
    E200982:
      'Technical error while performing the operation, please try again later!',
    E200983:
      'Technical error while performing the operation, please try again later!',
    E200984:
      'Technical error while performing the operation, please try again later!',
    E200985:
      'Technical error while performing the operation, please try again later!',
    E200986:
      'Technical error while performing the operation, please try again later!',
    E200987:
      'Technical error while performing the operation, please try again later!',
    E200988:
      'Technical error while performing the operation, please try again later!',
    E200990:
      'Technical error while performing the operation, please try again later!',
    E200991:
      'Technical error while performing the operation, please try again later!',
    E200992: 'User is not logged in',
    E200993:
      'Technical error while performing the operation, please try again later!',
    E200995:
      'Technical error while performing the operation, please try again later!',
    E200996:
      'Technical error while performing the operation, please try again later!',
    E200997:
      'Technical error while performing the operation, please try again later!',
    E200998:
      'Technical error while performing the operation, please try again later!',
    //==================================================================================
    E700009: 'Incorrect password format',
    E700010: 'User already exists',
    E700011:
      'Technical error while performing the operation, please try again later!',
    E700012: 'Invalid passcode',
    E700014: 'Account is locked',
    E700015: 'Invalid verification code',
    E700016: 'User does not exist',
    E700017:
      'Your new password cannot be the same as any of your previous passwords',
    E700003:
      'Technical error while performing the operation, please try again later!',
    E700004:
      'Technical error while performing the operation, please try again later!',
    E700005:
      'Technical error while performing the operation, please try again later!',
    E700006:
      'Technical error while performing the operation, please try again later!',
    E700007:
      'Technical error while performing the operation, please try again later!',
    E700008:
      'Technical error while performing the operation, please try again later!',
    E800019: 'Account has a balance or blocked amount',
    E470001: 'User already added to your list of beneficiaries',
    E800238:
      'Maximum number of primary cards [5] exceeded for product [0001][Visa Platinum Prepaid MC] and customer',
    E600002: 'The Iqama Number Is Not Found at NIC',
    E600003: 'Not Authorized',
    E600004: 'The Passport Number Is Not Found at NIC',
    E600005: 'The Passport Number Is Not Found at NIC',
    E600006: 'The Visa Number Is Not Found at NIC',
    E600007: 'The Combination of GCC NIN with Nationality is Not Found at NIC',
    E600008:
      'The Combination of GCC Passport Number with Nationality is Not Found at NI',
    E600009: 'The Nin format is not valid',
    E600010: 'The IdExpiryDate format is not valid',
    E600011: '(CitizenInfoByNIN) IdExpiryDate does not match NIC records',
    E600012: 'The IqamaNumber format is not valid',
    E600013: 'The IqamaExpiryDate format is not valid',
    E600014: '(ResidentInfoByIqama) IqamaExpiryDate does not match NIC records',
    E600015: 'The VisaIssueDateH format is not valid',
    E600016: 'The PassportExpriyDate format is not valid',
    E600017: '(VisitorInfo) VisaIssueDateH does not match NIC records',
    E600018: 'The VisaNumber format is not valid',
    E600019: 'The PassportNumber format is not valid',
    E600020: '(VisitorInfo) VisaIssueDate does not match NIC records',
    E600021: 'The VisaIssueDate format is not valid',
    E600022: 'The GccNIN format is not valid',
    E600023:
      '(CitizenInfoByPassport) PassportExpriyDate does not match NIC records',
    E600024: 'The GccPassportNumber format is not valid',
    E600025: 'This Nationality is not a valid GCC Nationality',
    E600026: 'The DependentId format is not valid',
    E600027: '(CitizenDependentInfo) DependentId does not match NIC records',
    E600028: 'The DependentIqama format is not valid',
    E600029:
      '(AlienDependentInfoByIqama) DependentIqama does not match NIC records',
    E600030: 'The DateOfBirthG format is not valid',
    E600031: '(ResidentInfoByIqama) DateOfBirthH does not match NIC records',
    E600032:
      'An Error Occurred while processing your request. Please try again later',
    E600033: 'Duplicate Record, transaction ID already exist ',
    E600034: 'Transaction denied due to missing original transaction id. ',
    E600035: 'Transaction denied due to invalid original transaction id. ',
    E600036: 'Transaction denied due to card number length error',
    E600037: 'Transaction denied due to invalid card number',
    E600038: 'Transaction denied due to invalid payment instrument ',
    E600039: 'Transaction denied due to invalid card holder name. ',
    E600040: 'Transaction denied due to invalid address. ',
    E600041: 'Transaction denied due to invalid postal code. ',
    E600042: 'Problem occurred while validating transaction data',
    E600043: 'Payment instrument not enabled. ',
    E600044: 'Brand not enabled',
    E600045: 'Problem occurred while doing validate original transaction ',
    E600046: 'Transaction denied due to Institution ID mismatch',
    E600047: 'Transaction denied due to Merchant ID mismatch ',
    E600048: 'Transaction denied due to Terminal ID mismatch ',
    E600049: 'Transaction denied due to Payment Instrument mismatch ',
    E600050: 'Transaction denied due to Currency Code mismatch',
    E600051: 'Transaction denied due to Card Number mismatch ',
    E600052: 'Transaction denied due to invalid Result Code ',
    E600053:
      'Problem occurred while doing perform action code reference id (Validate Original Transaction)',
    E600054:
      'Problem occurred while loading default institution configuration (Validate Original Transaction) ',
    E600055:
      'Transaction denied due to previous capture check failure (Validate Original Transaction)',
    E600056:
      'Transaction denied due to capture amount versus auth amount check failure (Validate Original ',
    E600057:
      'Transaction denied due to void amount versus original amount check failure (Validate Original ',
    E600058:
      'Transaction denied due to previous void check failure (Validate Original Transaction) ',
    E600059:
      'Transaction denied due to authorization already captured (Validate Original Transaction) ',
    E600060: 'Problem occurred while validating original transaction ',
    E600061: 'No external connection details for Extr Conn id : ',
    E600062:
      'Alternate external connection details not found for the alt Extr Conn id :',
    E600063: 'Transaction action is null ',
    E600064: 'ISO MSG is null. See log for more details! ',
    E600065:
      'Problem occurred while loading default messages in ISO Formatter ',
    E600066:
      'Problem occurred while formatting purchase request in B24 ISO Message Formatter',
    E600067:
      'Problem occurred while formatting Reverse purchase request in B24 ISO Message Formatter',
    E600068:
      'Problem occurred while formatting authorization request in B24 ISO Message Formatter',
    E600069:
      'Problem occurred while formatting Capture request in B24 ISO Message Formatter',
    E600070:
      'Problem occurred while formatting reverse authorization request in B24 ISO Message Formatter',
    E600071:
      'Problem occurred while formatting Reverse Capture request in B24 ISO Message Formatter',
    E600072: 'External message system error ',
    E600073: 'Unable to process the transaction.',
    E600074: 'Problem occurred during transaction. ',
    E600075: 'Transaction Not Processed due to Empty Authentication Status',
    E600076: 'Transaction Not Processed due to Invalid Authentication Status ',
    E600077: 'Transaction Not Processed due to Empty Enrollment Status',
    E600078: 'Transaction Not Processed due to Invalid Enrollment Status ',
    E600079: 'Transaction Not Processed due to invalid CAVV ',
    E600080: 'Transaction Not Processed due to Empty CAVV',
    E600081: 'Problem occurred while converting amount',
    E600082: 'Problem occurred while building refund request.',
    E600083: 'Problem occurred in refund process.',
    E600084: 'Invalid payment id ',
    E600085: 'Problem occurred while getting payment details.',
    E600086: 'Payment details missing.',
    E600087: 'Transaction time limit exceeds. ',
    E600088: 'Problem occurred while getting IP block details.',
    E600089: 'IP address is blocked already ',
    E600090: 'Problem occurred while loading payment page. ',
    E600091: 'Denied by Risk ',
    E600092:
      'Problem occurred while updating description details in payment log',
    E600093: 'Payment Page validation failed due to invalid Order Status: ',
    E600094: 'Problem occurred while getting terminal details.',
    E600095: 'Invalid terminal key.',
    E600096: 'Missing terminal key.',
    E600097: 'Problem occurred while processing direct debit.',
    E600098: 'Payment details not available',
    E600099: 'Instrument not allowed in Terminal and Brand ',
    E600100: 'Problem occurred while getting payment instrument. ',
    E600101: 'Problem occurred while getting transaction details ',
    E600102: 'Transaction denied due to invalid processing option action code ',
    E600103: 'Transaction denied due to invalid instrument ',
    E600104: 'Transaction denied due to invalid currency code. ',
    E600105: 'Transaction denied due to missing amount. ',
    E600106: 'Transaction denied due to invalid amount. ',
    E600107: 'Transaction denied due to invalid Amount/Currency.',
    E600108: 'Transaction denied due to invalid track ID ',
    E600109: 'Transaction denied due to invalid UDF1:',
    E600110: 'Transaction denied due to invalid UDF2:',
    E600111: 'Transaction denied due to invalid UDF3:',
    E600112: 'Transaction denied due to invalid UDF4:',
    E600113: 'Transaction denied due to invalid UDF5:',
    E600114: 'Missing payment instrument.',
    E600115: 'Transaction denied due to failed card check digit calculation',
    E600116: 'Transaction denied due to missing CVD2.',
    E600117: 'Transaction denied due to invalid CVD2.',
    E600118: 'Transaction denied due to invalid CVV. ',
    E600119: 'Transaction denied due to missing expiry year. ',
    E600120: 'Transaction denied due to invalid expiry year. ',
    E600121: 'Transaction denied due to missing expiry month. ',
    E600122: 'Transaction denied due to invalid expiry month. ',
    E600123: 'Transaction denied due to missing expiry day. ',
    E600124: 'Transaction denied due to invalid expiry day. ',
    E600125: 'Transaction denied due to expiration date. ',
    E600126: 'Card holder name is not present ',
    E600127: 'Card address is not present ',
    E600128: 'Card postal code is not present ',
    E600129: 'Transaction denied due to missing CVV. ',
    E600130: 'Terminal inactive. ',
    E600131:
      'Terminal Action not enabled for Transaction request, Terminal “termid” ,Tran Action : “action” ',
    E600132:
      'Terminal Payment Instrument not enabled for Transaction request, Terminal “termid ” , Tran Instrument:"PAYMENT_INSTRUMENT" ',
    E600133: 'Problem occurred while authorize ',
    E600134: 'Problem occurred while getting risk profile details ',
    E600135: 'Denied by risk : Maximum Floor Limit Check - Fail ',
    E600136: 'Transaction denied due to Risk : Maximum transaction count ',
    E600137: 'Transaction denied due to Risk : Maximum processing amount ',
    E600138: 'Problem occurred while getting currency. ',
    E600139: 'Invalid payment instrument ',
    E600140: 'Problem occurred while getting brand rules details. ',
    E600141: 'Instrument not enabled. ',
    E600142: 'Problem occurred while getting terminal details. ',
    E600143: 'Invalid subsequent transaction, payment id is null or empty. ',
    E600144: 'Problem occurred while getting transaction log details. ',
    E600145: 'Missing encrypted card number. ',
    E600146: 'Card decryption failed. ',
    E600147:
      '“transaction id” is a subsequent transaction, but original transaction id is invalid : ',
    E600148: 'Missing currency. ',
    E600149: 'Invalid amount. ',
    E600150: 'Invalid track id. ',
    E600151: 'Invalid user defined field3.',
    E600152: 'Problem occurred while validating payment details ',
    E600153: 'Problem occurred while verifying payment details. ',
    E600154: 'Payment id missing. ',
    E600155: 'Transaction in progress in another tab/window. ',
    E600156: 'Problem occurred during merchant response encryption. ',
    E600157: 'Invalid Payment Status ',
    E600158: 'Problem occurred while getting payment instrument list ',
    E600159: 'Sorry, this instrument is not handled ',
    E600160: 'Denied by risk : Risk Profile does not exist ',
    E600161: 'Problem occurred while performing transaction risk check ',
    E600162: 'Problem occurred while performing risk check ',
    E600163: 'Problem occurred while determining payment instrument ',
    E600164: 'Perform risk check : Failed ',
    E600165: 'Invalid subsequent transaction, Tran Ref id is null or empty. ',
    E600166:
      'Problem occurred in method loading original transaction data(card number, exp month / year) for orig_tran_id ',
    E600167: 'Transaction denied due to missing card number. ',
    E600168:
      'Transaction denied due to refund amount greater than auth amount check failure ( Validate Original Transaction ) ',
    E600169: 'Problem occurred while getting external connection details. ',
    E600170:
      'Problem occurred while getting external connection details for Extr CConn id : ',
    E600171:
      'Problem occurred while formatting Refund request in B24 ISO Message Formatter',
    E600172:
      'Problem occurred while formatting Reverse Refund request in B24 ISO Message Formatter',
    E600173: 'Host (SWITCH) timeout ',
    E600174: 'Merchant is not allowed for encryption process. ',
    E600175: 'Decrypting transaction data failed. ',
    E600176: 'Invalid input data received. ',
    E600177: 'Merchant encryption enabled. ',
    E600178: 'IVR not enabled. ',
    E600179: 'Authentication not available. ',
    E600180: 'Card encryption failed.',
    E600181: 'Error occurred while getting Merchant ID ',
    E600182: 'Encryption enabled. ',
    E600183: 'Transaction denied due to brand directory unavailable  ',
    E600184: 'Transaction denied due to Risk : Maximum transaction count ',
    E600185: 'Denied by risk : Negative Card check - Fail ',
    E600186: 'Transaction Not Processed due to Empty XID ',
    E600187: 'Transaction Not Processed due to invalid XID  ',
    E600188: 'Error occurred in Determine Payment Instrument ',
    E600189:
      'Transaction denied due to Risk : Minimum Transaction Amount processing ',
    E600190:
      'Transaction denied due to Risk : Maximum refund processing amount ',
    E600191: 'Transaction denied due to Risk : Maximum processing amount',
    E600192: 'Transaction denied due to Risk : Maximum debit amount ',
    E600193:
      'Transaction denied due to Risk : Transaction count limit exceeded for the IP ',
    E600194:
      'Transaction denied due to previous refund check failure ( Validate Original Transaction ) ',
    E600195: 'Denied by risk : Negative BIN check - Fail ',
    E600196: 'Denied by risk : Declined Card check – Fail ',
    E600197: 'Problem occurred while doing perform transaction ',
    E600198: 'Missing payment details ',
    E600199: 'Problem occurred while getting currency minor digits ',
    E600200: 'Bin range not enabled ',
    E600201: 'Action not enabled ',
    E600202: 'Institution config not enabled ',
    E600203:
      'Problem occurred while processing the hosted transaction request ',
    E600204: 'Problem occurred while verifying tranportal id ',
    E600205: 'Invalid tranportal id ',
    E600206: 'Invalid data received ',
    E600207: 'Invalid payment detail ',
    E600208: 'Invalid brand id ',
    E600209: 'Missing card number',
    E600210: 'Invalid card number ',
    E600211: 'Missing card holder name ',
    E600212: 'Invalid card holder name ',
    E600213: 'Missing cvv ',
    E600214: 'Invalid cvv ',
    E600215: 'Missing card expiry year ',
    E600216: 'Invalid card expiry year ',
    E600217: 'Missing card expiry month ',
    E600218: 'Invalid card expiry month ',
    E600219: 'Invalid card expiry day ',
    E600220: 'Card expired ',
    E600221: 'Invalid user defined field ',
    E600222: 'Missing original transaction id ',
    E600223: 'Invalid original transaction id ',
    E600224:
      'Problem occurred while formatting Reverse completion request in ISO Message Formatter ',
    E600225:
      'Problem occurred while formatting Reverse refund request in ISO Message Formatter ',
    E600226:
      'Problem occurred while formatting Reverse refund request in ISO Message Formatter ',
    E600227:
      'Problem occurred while formatting Reverse purchase request in ISO Message Formatter ',
    E600228:
      'Problem occurred while formatting Capture request in ISO Message Formatter ',
    E600229:
      'Problem occurred while formatting authorization request in ISO Message Formatter ',
    E600230:
      'Problem occurred while formatting refund request in ISO Message Formatter ',
    E600231:
      'Problem occurred while formatting purchase request in ISO Message Formatter ',
    E600232: 'NOT SUPPORTED ',
    E600233: 'Payment Instrument Not Configured ',
    E600234: 'Problem occurred while sending/receiving ISO message ',
    E600235: 'Problem occurred while doing perform ip risk check ',
    E600236: 'Merchant response url is down ',
    E600237: 'Payment details verification failed ',
    E600238: 'Invalid payment data ',
    E600239: 'Problem occurred while cancelling the transaction ',
    E600240: 'Merchant not enabled ',
    E600241: 'External connection not enabled ',
    E600242: 'Payment encryption failed ',
    E600243: 'Brand rules not enabled ',
    E600244: 'Payment option(s) not enabled ',
    E600245: 'Payment hashing failed ',
    E600246: 'Problem occurred during VEREQ process ',
    E600247: 'Transaction details not available ',
    E600248: 'Signature validation failed ',
    E600249: 'PARes status not successful ',
    E600250: 'Brand directory unavailable ',
    E600251: 'PARes status not successful ',
    E600252: '3d secure not enabled for the brand',
    E600253: 'Invalid card check digit ',
    E600254: 'PARes status not successful ',
    E600255:
      'Problem occurred while formatting purchase request in MASTER ISO Message Formatter ',
    E600256: 'Problem occurred while validating xml message format ',
    E600257: 'Problem occurred while validation VERES message format ',
    E600258: 'VERES message format is invalid ',
    E600259:
      'Problem occurred while formatting Credit request in MASTER ISO Message Formatter ',
    E600260:
      'Problem occurred while formatting Reverse purchase request in MASTER ISO Message Formatter ',
    E600261:
      'Problem occurred while formatting Reverse Credit request in MASTER ISO Message Formatter ',
    E600262:
      'Problem occurred while formatting reverse authorization request in MASTER ISO Message Formatter ',
    E600263:
      'Problem occurred while formatting Reverse Capture request in MASTER ISO Message Formatter ',
    E600264:
      'Problem occurred while formatting Capture request in MASTER ISO Message Formatter ',
    E600265: 'Transaction Denied due to missing Master Brand ',
    E600266: 'Transaction Denied due to missing Visa Brand ',
    E600267: 'Problem occurred in determine payment instrument ',
    E600268: 'Invalid subsequent transaction, track id is null or empty ',
    E600269: 'Transaction denied due to invalid original transaction ',
    E600270: 'Transaction denied due to Risk : Maximum credit amount ',
    E600271: 'Problem occurred while validating original transaction ',
    E600272: 'Transaction denied due to invalid PIN ',
    E600273: 'Transaction denied due to duplicate Merchant trackid ',
    E600274: 'Transaction denied due to missing Merchant trackid ',
    E600275: 'Missing Merchant Track Id ',
    E600276: 'Invalid Buyer Email ID ',
    E600277: 'Invalid Buyer Mobile No. ',
    E600278: 'Invalid Buyer Name ',
    E600279: 'Invalid Minor digits length ',
    E600280: 'Invalid Expiry Date ',
    E600281: 'Invalid Invoice Id ',
    E600282: 'Invalid Item Description ',
    E600283: 'Invalid Udf1',
    E600284: 'Pin specified for card [var] checked and incorrect',
    E600285: 'Account [var][var] under institution [var] already exists',
    E600286:
      'Account number not provided and account number generation not allowed for account type [var]',
    E600287:
      'Invalid configuration for account number generation under account type [var]. [var]',
    E600288:
      'Account number generated has length [var] more than maximum allowed [var]',
    E600289: 'Failed generating unique account number after [var] attempts',
    E600290: 'Multiple default accounts specified',
    E600291: 'No default accounts specified',
    E600292: 'Failed generating IBAN for account [var]',
    E600293: 'CCS Details specified for non-credit account! Action not allowed',
    E600294: 'CCS account [var] under institution [var] already exists',
    E600295:
      'Attempt to update the profile of existing ccs account [var]. Action not allowed',
    E600296:
      'Attempt to update the scheme of existing ccs account [var]. Action not allowed',
    E600297:
      'Attempt to update the cycle of existing ccs account [var]. Action not allowed',
    E600298:
      'Invalid credit limit specified for account [var, credit limit cannot be negative',
    E600299: 'Block code [var] not found',
    E600300: 'Account [var] already has the requested block code [var]',
    E600301:
      'Requested block code [var] has a lower priority than the current one [var]',
    E800020: 'Account Block Module Not Enabled. Please review configuration',
    E800021: 'Account has instalment, block code [var] not allowed',
    E800022: 'Multiple addresses are specified for [var, only one is allowed',
    E800023: 'Address link for link id [var] type [var] role [var] not found',
    E800024: 'Party ID for customer with ID [var] not found',
    E800025: 'Invalid link/unlink request. [var]',
    E800026:
      'Account [var] and card [var] specified belong to different customers',
    E800027:
      'Account [var] and card [var] specified belong to different institutions',
    E800028: 'Account [var] to unlink is not already linked to card [var]',
    E800029:
      'Account [var][var] already linked to another valid primary card. Card product options set to reject this action',
    E800030:
      'Account [var][var] is already the default account of another valid primary card',
    E800031:
      'Account [var][var] not linked to another valid primary card and card product options are configured to reject this action.',
    E800032:
      'Account [var][var] is already the default of another valid secondary card and card product is configured to reject this action',
    E800033:
      'Attempt to unlink an account [var][var] from a primary card when the account is linked to valid additional cards and the product options are configured to reject this action',
    E800034:
      'Attempt to unlink the default account of card [var]. Action not allowed. To unlink the default account of a card, you first need to change it. All cards should have a default account',
    E800035:
      'Attempt to create a new supplementary card and link it to a new account when the card product options specify that the account should be linked to a valid primary card to be able to link it to a secondary card',
    E800036: 'No account with currency [var] found linked to card [var]',
    E800037: 'Multiple accounts with currency [var] found linked to card [var]',
    E800038: 'No cards with default account [var] [var] found',
    E800039: 'Account [var][var] and card [var] specified are not linked',
    E800040:
      'Account load is not allowed for account having account type [var]',
    E800041:
      'Account load is not allowed for account having full account logging disabled [var]',
    E800042: 'Account load is not allowed for account having status [var]',
    E800043: 'Account load is not allowed for account having status [var]',
    E800044: 'Card [var] expired on [var, load not allowed',
    E800045: 'Load not allowed for card [var] having status [var]',
    E800046: 'Load not allowed for card [var] with product [var]',
    E800047:
      'Application number [var] is not linked to external application number [var]',
    E800048:
      'Application [var] external number [var] already exists under institution [var]',
    E800049:
      'Configuration Error! No starting point configuration for process control [var]',
    E800050: 'Process stage [var][var] failed',
    E800051:
      'Application is in [var][var] when it has already passed this stage',
    E800052: 'Invalid process stage [var][var]. Error [var]',
    E800053: 'Validation check failed',
    E800054:
      'Customer determined not eligible [var][var]. Application Rejected',
    E800055: 'Scoring and Limit Assignment Failed',
    E800056: '[var] not returned from rule engine for [var]',
    E800057: 'No variables returned from rule engine call at stage [var]',
    E800058: 'Application type from [var] to [var] is not allowed',
    E800059: 'Application status [var] does not allow application type update',
    E800060:
      'New application type [var] is corporate but no entity is specified',
    E800061:
      'Attempt to link the application [var] of type [var] non corporate to an entity',
    E800062: 'Application status [var] does not allow product update',
    E800063: 'Application status [var] does not allow application update',
    E800064: 'Application status update from [var] to [var] is not allowed',
    E800065: 'Application status [var] does not allow cycle update',
    E800066: 'Application [var] already has the card [var] generated for it',
    E800067: 'No product is specified for application [var].',
    E800068: 'Limit assignment fialed for application [var].',
    E800069: 'Stage [var][var] failed for application [var]',
    E800070: 'Application [var] is already referred to [var]',
    E800071: 'Application [var] has status [var]. Referal not allowed',
    E800072:
      'Selected Limit Specified but no limits calculated for application [var]',
    E800073:
      'Application [var] has status [var] not allowed for limit selection',
    E800074: 'Requested limit code [var] not found for application',
    E800075:
      'selected limit value [var] for limit code [var] is different than the one calculated [var]',
    E800076: 'Multi-currency request not allowed for product [var][var]',
    E800077: 'Requested currency [var] is not allowed for product [var][var]',
    E800078: 'Application status [var] does not allow currency list update',
    E800079:
      'Specifying the credit account number for multi-currency requests is not allowed',
    E800080:
      'Cycle Code [var] not allowed for entity [var, accepted cycle codes are [var]',
    E800081:
      'Statement Date [var] is older than the maximum maintained one [var]',
    E800082: 'Behavior Score for account is not available',
    E800083:
      'Issuance action [var] does not have a batch type associated with it',
    E800084: 'Operations on card already complete, Re-Batching not allowed',
    E800085: 'There are no pending actions on card',
    E800086:
      'Card [var] is in a no-card production batch. Re-batching not allowed',
    E800087: 'No updates on the card batch are specified',
    E800088:
      'Requested batch type [var] is not allowed for moving a card to a pending action batch',
    E800089:
      'Neither Ggenerate Pin nor Generate Card are specified. At least one action should be specified',
    E800090: 'Card is already in a batch with the requested actions',
    E800091:
      'Credit limit change for account [var] is not allowed in the credit limit expiry date cycle phases',
    E800092:
      'Credit limit increase value [var] is greater than maximum allowed [var] for scheme [var]',
    E800093:
      'Requested credit limit [var] exceeds requested granted credit limit [var]',
    E800094:
      'Requested credit limit [var] exceeds current existing credit limit granted [var]',
    E800095: 'Payment Plan Set not specified',
    E800096:
      'Account currency [var] is different than payment plan currency [var]',
    E800097:
      'Account [var] is canceled or is in collection. Payment Plan not allowed',
    E800098:
      'Account [var] has delinquency level [var] greater than maximum allowed for a new payment plan [var]',
    E800099:
      'Plan already exists for transaction id [var] under institution [var]',
    E800100: 'Payment plan set [var] has status [var] disabled',
    E800101: 'Cash payment plan is not allowed for scheme [var]',
    E800102: 'ATM Cash Plan is not allowed for scheme [var]',
    E800103:
      'Plan amount request [var] is lower than the minimum allowed [var] for set',
    E800104:
      'Payment plan set [var] does not support the number of instalments [var] requested',
    E800105: 'Transaction value [var] exceeds set [var] limit',
    E800106: 'Account Instalment Limit [var] exceeded',
    E800107:
      'Could not find a suitable payment plan set options under set [var] for amount [var][var, number of instalments [var]',
    E800108:
      'Invalid rate divisor [var] for payment plan. Please verify the configuration',
    E800109: 'Invalid charge calculation method [var] for plan',
    E800110:
      'Invalid profile interest date [var]. Supported values [1 - System Date][2 - Local Date]',
    E800111: 'Item with id [var] has un-used component [var]',
    E800112:
      'Apply credit item to component received positive amount [var] not supported',
    E800113:
      'No delinquency profile is found for account [var] delinquency level [var]',
    E800114:
      'No Debt Priority setup found for account [var] delinquency level [var]',
    E800115: 'Invalid debt priority component [var] cycle [var] requested',
    E800116:
      'Duplicate debt priority with component [var] time band [var] found',
    E800117: 'Due age component for account [var] with id [var] not found',
    E800118: 'Illegal debt age [var] requested',
    E800119: 'Due age details not found for account [var]',
    E800120: 'Illegal cycle number [var]',
    E800121: 'Illegal time band [var]',
    E800122: 'Illegal component code [var]',
    E800123: 'Due amounts for account [var] not found',
    E800124: 'Not due amounts for account [var] not found',
    E800125: 'Received credit for negative value [var] for account [var]',
    E800126:
      'Component detail for code [var] under scheme [var] and profile [var] not found',
    E800127: 'Unknown interest calculation method [var]',
    E800128: 'Unknown rate basis [var] for profile [var]',
    E800129: 'Uknown interest bucket [var]',
    E800130:
      'Incorrect operation result! Ineterest left after bucket adjustment [var]',
    E800131: 'Amount not fully applied, remaining [var]',
    E800132: 'Snapshot for account [var] not found for date [var]',
    E800133: 'Unknown late payment calculation method [var] for profile [var]',
    E800134:
      'Amount [var] to apply for due surplus for account [var] is positive',
    E800135: 'Amount [var] to apply for surplus for account [var] is positive',
    E800136: 'Account [var] is in an illegal cycle phase [var]',
    E800137: 'Delinqueny increase date for account [var] not found',
    E800138: 'Unknown delinquency calculation method [var] for profile [var]',
    E800139:
      'Amount to apply on due surplus for debit must be positive. Received [var]',
    E800140:
      'Amount to apply on surplus for debit must be postive, Received [var]',
    E800141:
      'The total due balance on the account [var] does not match the total balance on the due component [var]',
    E800142:
      'The total not due balance on the account [var] does not match the total balance on the not due component [var]',
    E800143:
      'The total balance on the account [var] does not match the sum of the balance components caluclated [var] for account id [var]',
    E800144:
      'The total due balance on the account [var] does not match the total balance on the due age component [var]',
    E800145:
      'Item reference with source [var] type [var] reference [var] version [var] not found',
    E800146:
      'Duplicate item received source [var] type [var] reference [var] version [var]',
    E800147:
      "The ccs account with id [var] doesn't have a direct debit rule account with number [var] and currency [var]",
    E800148: 'Direct debit for account [var] not found',
    E800149: 'Card [var] and account [var] specified are not linked',
    E800150:
      'No valid non-restricted date after [var] under calendar id [var] found',
    E800151: 'Invalid item type [var]',
    E800152: 'Cyclce change not allowed for account [var]',
    E800153:
      'A pending statement for statement date [var] request already exists for account [var]',
    E800154:
      'Item transaction id [var] is different than the one specified [var]',
    E800155:
      'Account for item with id [var] is different than the one specified',
    E800156: 'Plan already exists for item id [var] under institution [var]',
    E800157:
      'Item ID is specified for new payment plan creation with action not supporting association',
    E800158: 'Account [var] has no balance to reschedule',
    E800159:
      'Account balance [var] is greater than the requested credit limit [var]. Action not allowed.',
    E800160:
      'The total installment balance becomes [var] greater than balance with no installments [var]. Action not allowed',
    E800161: 'Account has no balance that can be rescheduled',
    E800162: 'Failed applying intermediate item. Reason [var]',
    E800163: 'Account has an overlmit of [var]. Action not allowed',
    E800164: 'Account has block code [var]. Limit decrease not allowed',
    E800165: 'Account has block code [var]. Limit increase not allowed',
    E800166:
      'New credit limit value [var] exceeds maximum allowed for scheme [var]',
    E800167: 'Account [var] is canceled, credit limit increase not allowed',
    E800168:
      'Account [var] is in over-limit of [var, limit increase not allowed',
    E800169: 'Account [var] has delinquency [var, limit increase not allowed',
    E800170: 'Limit decrease value [var] exceeds the maximum allowed [var]',
    E800171: 'Limit increase value [var] exceeds the maximum allowed [var]',
    E800172: 'Account [var] has [var] surplus, limit increase not allowed',
    E800173:
      'Account limit utilization [var] is less than the minimum allowed [var] %',
    E800174:
      'Account limit utilization [var] is more than the maximum allowed [var]',
    E800175:
      'Account had another limit increase since [var] days. Limit increase is not allowed within [var] days from the last one',
    E800176:
      'The last activity for the account was done since [var] days less than minimum required [var]',
    E800177:
      'Account [var] has no balance available to be converted to payment plan',
    E800178: 'Payment plan has status [var] not allowed for full payment',
    E800179:
      'Amount specified in the request [var] does not match remaining amount [var]',
    E800180:
      'Currency of remaining amount [var] does not match the plan currency [var]',
    E800181:
      'Installment balance corrupted. Remaining amount [var] while total instalment amount is [var]',
    E800182: 'Limit increase is not allowed for account',
    E800183:
      'Account [var] is in collection, credit limit increase not allowed',
    E800184:
      'The transaction is posted [var] cycles ago greater than the maximum allowed [var]',
    E800185:
      'The maximum number of payment plans per account is exceeded. Current number [var] max [var]',
    E800186: 'The items specified do not have the same currency',
    E800187: 'Unposted Item with id [var] not allowed for payment plan',
    E800188:
      'Item with id [var] is a credit item, not allowed for payment plan',
    E800189: 'Payment Plan [var] not allowed for rescheduling',
    E800190: 'Payment plan [var] is only allowed for rescheduling',
    E800191:
      'Both number of instalments and instalment amount are specified. Only one is allowed',
    E800192:
      'Transaction amount [var] is greater than the amount [var] available for the account to be converted to payment plan',
    E800193:
      'Credit Transaction Billing currency [var] does not match that of the selected account [var][var]',
    E800194:
      'Insufficient funds for action. Account Open To Buy [var] Requested Amount [var]',
    E800195:
      'Behavior score [var] less than minimum allowed [var] for limit increase',
    E800196:
      'Corrupted account balance. The over-limit is greater than the components balance',
    E800197:
      'Requested delinquency level [var] is greater than the current existing delinquency level [var]',
    E800198: 'Transfer from and to currency specified are the same',
    E800199: 'Account [var] already has the requested due amount [var]',
    E800200:
      'Account does not have enough not due amount to move to due. Due incrase [var, current not due amount [var]',
    E800201:
      'Account does not have enough due amount to move to not due. Due decrease [var, current due amount [var]',
    E800202:
      'The requested instalment amount [var] results in [var] number of installments not supported. Maximum allowed [var]',
    E800203: 'The specified cycle id [var] and code [var] are not linked',
    E800204: 'Cycle with id [var] not found',
    E800205: 'Cycle with code [var] under institution with id [var] not found',
    E800206: 'The payment plan has status [var] not allowed for initialization',
    E800207: 'End of Day Running. Action [var] not allowed during EOD run',
    E800208:
      'Item with id [var] was already reversed on [var]. Descripiton [var]',
    E800209: 'Item to reversed is not yet posted and already suspended',
    E800210: 'Item type [var] is not allowed for reversal',
    E800211: 'End of cycle running. Action not allowed',
    E800212:
      'External account specified [var] does not match the account direct debit rule [var]',
    E800213:
      'New cash limit specified [var] has a different currency than the credit account currency [var]',
    E800214:
      'New cash limit specified [var] exceeds the credit limit of the account [var]',
    E800215:
      'New Cash Limit is [var]% of the credit limit, exceeds the maximum [var]% allowed. Action not allowed.',
    E800216: 'New cash limit [var] is less than the current cash usage [var]',
    E800217: 'Account is already closed',
    E800218: 'Account is already closed on [var]',
    E800219:
      'Account balance specified [var] does not match the actual account balance',
    E800220:
      'Account surplus specified [var] does not match the actual account surplus',
    E800221:
      'Number of installments [var] for partial plan with percentage [var] is not supported for the requested amount [var]',
    E800222:
      'Item to be reversed is not yet posted, not allowed to be reversed',
    E800223:
      'Wrong configuration, Reversal item has the same type [var] as original item [var]',
    E800224: 'Settlement date [var] is too old',
    E800225: 'Load Amount should be equal or greator than Threshold Amount',
    E800226: 'Account has block code [var]. Transaction not allowed',
    E800227:
      'Attempt to create a secondary card without a parent card! Each secondary card should have a primary card',
    E800228:
      'Parent card specified for a primary card! Only secondary cards are allowed to have a parent card.',
    E800229: 'Pan specified for new card creation [var] already exists',
    E800230: 'VPAN specified for new card creation [var] already exists',
    E800231: 'Provided [var] and [var] for card are not linked',
    E800232:
      'Multiple cards with the pan display [var] and account number [var] [var] found',
    E800233: 'Card [var] specified is not a primary card',
    E800234: 'Card [var] does not have secondary cards',
    E800235:
      'No card ending with [var, expiry date [var] and linked to mobile [var] found',
    E800236:
      'Multiple card ending with [var, expiry date [var] and linked to mobile [var] found',
    E800237: 'Card identifier and SMS identifier refer to 2 different cards',
    E800239:
      'Maximum number of additional cards [var] exceeded for product [var][var] and customer [var]',
    E800240: 'New primary cards are not allowed for product [var][var]',
    E800241: 'New additional cards are not allowed for product [var][var]',
    E800242:
      'Staff customer reached maximum number of primary cards allowed [var]',
    E800243:
      'Staff customer reached maximum number of secondary cards allowed [var]',
    E800244: 'Account has block code [var] not allowed for re-issuance',
    E800245: 'New Plastic for card [var] not allowed : [var]',
    E800246:
      'Maximum number of primary cards [var] exceeded for product [var][var] group [var] and customer [var]',
    E800247:
      'Maximum number of additional cards [var] exceeded for product [var][var] group [var] and customer [var]',
    E800248:
      'New primary cards are not allowed for product [var][var] under group [var]',
    E800249:
      'New additional cards are not allowed for product [var][var] under group [var]',
    E800250: 'Account has block code [var] not allowed for activation',
    E800251: 'Account [var][var] and card [var] specified are not linked',
    E800252: 'No cards with default account [var] [var] found',
    E800253: 'No account with currency [var] found linked to card [var]',
    E800254: 'Multiple accounts with currency [var] found linked to card [var]',
    E800255:
      'Account deriviation method specifies to use currency but no currency is specified',
    E800256: 'Ccs Account [var][var] and card [var] specified are not linked',
    E800257:
      'Ccs Account [var][var] and Account [var] [var] specified are not linked',
    E800258: 'Function [var] not enabled. Please check the configuration',
    E800259: 'Card product [var] not allowed for institution [var]',
    E800260: 'No suitable product found for clear pan [var]',
    E800261: 'Product [var] not suitable for provided pan [var]',
    E800262:
      'Unable to determine card product to use. Not enough information available',
    E800263: 'No suitable card product found for entry [var]',
    E800264: 'Multiple products found for entry [var]',
    E800265:
      'Product [var] specifies to re-evaluate card product but no new suitable product found',
    E800266: 'Item amount [var] less than minimum allowed',
    E800267: 'Item amount [var] greater than minimum allowed',
    E800268: 'Customer [var] under institution [var] already exists',
    E800269: 'Customer [var] under institution [var] does not exist',
    E800270:
      "Error generating [var]. Pattern specifies [var] but it's not provided",
    E800271:
      'Error generating [var]. Field [var] has length [var] [var] then expected [var]',
    E800272: 'Failed converting gregorian date [var] to hijri',
    E800273: 'Failed converting hijri date [var] to gregorian',
    E800274:
      'E-Statement Subscription end date [var] is before subscription start date [var]',
    E800275: 'Customer already subscribed to e-statements on [var]',
    E800276: 'Customer already un-subscribed from e-statements on [var]',
    E800277: 'Card [var] belongs to a customer not subscribed to E-Statement',
    E800278: 'The contract of entity [var][var] has expired on [var]',
    E800279:
      'The contract of entity [var][var] is not yet started. Contract starts on [var]',
    E800280: 'Entity [var][var] has a canceled status [var][var]',
    E800281: 'No default card product is configured for entity [var][var]',
    E800282:
      'Entity [var][var] has [var] default products! Unable to determine product to use',
    E800283: 'Supplementary card creation for entity [var][var] is not allowed',
    E800284: 'Re-Issuance is not allowed for entity [var] [var]',
    E800285: 'Product [var] not allowed for [var]',
    E800286: 'Replacement is not allowed for entity [var][var]',
    E800287: 'Renewal is not allowed for entity [var][var]',
    E800288:
      'Direct debit purge date [var] expires in [var] days not allowed for corporate cards',
    E800289:
      'Direct debit purge date [var] expired since [var] not allowed for corporate cards',
    E800290: 'Only full balance payment for corporate cards is allowed',
    E800291: 'Direct debit account number [var] is not linked to entity [var]',
    E800292: 'Payment plans not allowed for corporate cards',
    E800293: 'Re-scheduling not allowed for corporate cards',
    E800294:
      'Card [var] is linked to entity [var] different than specified [var]',
    E800295: 'Pin mailer for the entity the card belongs to is not allowed',
    E800296:
      'Entity [var] has no default account and no account is specified in the request',
    E800297: 'Account [var] with currency [var] not found for entity [var]',
    E800298:
      'Entity Account [var] has currency [var] different than request one [var]',
    E800299:
      'New limit [var] for child entity [var] would exceed the limit for the parent entity [var]',
    E800300: 'All child limits [var] would exceed the parent entity one [var]',
    E800301:
      'Account [var] is linked to entity [var] different than specified [var]',
    E800302:
      'Card product [var][var] is not allowed for individual customers (without an entity link)',
    E800303: 'Fee currency [var] is different than account currency [var]',
    E800304:
      'Insufficient funds for action! Requied [var][var, available [var][var]',
    E800305: 'Account currency [var] do not match fee currency [var]',
    E800306: 'Fee is not allowed for accounts with full logging not enabled',
    E800307: 'ID Number [var] frozen. Action [var] not allowed',
    E800308: 'Customer [var] has his id frozen. Action [var] not allowed',
    E800309:
      'Account [var][var][var] belongs to a customer with a frozen ID. Action [var] not allowed',
    E800310: 'Unsupported action [var]',
    E800311: 'Status [var] requested is not allowed for new card creation',
    E800312:
      'Attempt to create a secondary card with primary [var] expired on [var]',
    E800313: 'Invalid expiry date [var] provided for new cad creation',
    E800314: 'Unable to determine validity to use for expiry date calculation',
    E800315: 'Expiry date [var] is not valid. Card expired since [var]',
    E800316: 'Failed generating PAN',
    E800317: 'Card to be replaced [var] not found',
    E800318: 'Card [var] is already replaced by card [var]',
    E800319: 'Card [var] has status [var] is not allowed for [var]',
    E800320: 'Account [var] has status [var] is not allowed for [var]',
    E800321: 'Parent card for secondar card [var] not found',
    E800322: 'Card [var] is about to expiry in [var]. Action not allowed',
    E800323: 'Card [var] is expired, Action not allowed',
    E800324: 'Account [var] provided is not the default account for card [var]',
    E800325: 'Renewal is not allowed for card product [var][var]',
    E800326: 'Card [var] expired on [var]. Early renewal is not allowed',
    E800327:
      'Early renewal for card [var] is not allowed as it expires in [var] days greater than allowed period [var] days',
    E800328:
      'Early renewal period not setup for product nor entity. Action not allowed',
    E800329:
      'Card [var] expiry date [var] is out of the allowed renewal range Pre[var] Post[var]',
    E800330: 'Card [var] has a status [var] canceled, action not allowed',
    E800331: 'Card [var] is already activated',
    E800332:
      'Supplementary card creation requested for supplementary card. Action not allowed.',
    E800333: 'Re-Issuance not allowed for card product [var]',
    E800334: 'Product change is not allowed for product [var][var]',
    E800335:
      'Product change is not allowed for expired cards under product [var][var]',
    E800336: 'Requested new product [var][var] is the same as the existing one',
    E800337: 'Product [var] not allowed for [var] issuance',
    E800338: 'Branch [var] not allowed for [var] issuance',
    E800339: 'User [var] not allowed for [var] issuance',
    E800340: 'User permission not allowed for [var] issuance',
    E800341: 'Card [var] not allowed for instant issuance',
    E800342:
      'Customer [var] specified is not linked to account [var] specified',
    E800343: 'Customer [var] sepcified is not linked to card [var] specified',
    E800344: 'Card [var] specified is not linked to account [var] specified',
    E800345: "at least an account wasn't matched with an account x record",
    E800346: "at least a card  wasn't matched with a card x record",
    E800347: 'No Statement Summary found for account [var]',
    E800348:
      'No statement summary found for account [var] and Cycle End Date [var]',
    E800349: 'No statement found for account [var] and statement date [var]',
    E800350: 'Invalid Search Parameters. Details [var]',
    E800351: 'Card [var] and account [var] specified are not linked',
    E800352: 'Account [var] has status [var] not in the requested list [var]',
    E800353: 'Card [var] has status [var] not in the requested list [var]',
    E800354:
      'Card [var] has additional number [var] different than requested [var]',
    E800355: 'Account does not have insurance products',
    E800356: 'Account Canceled but cancel reason not specified',
    E800357: 'Insurance Product is not allowed to be updated',
    E800358: 'Invalid Cycle Date for this account',
    E800359: 'Insurance Account Already Processed',
    E800360:
      'Customer not allowed for this Product Insurance. [var] Not Canceled',
    E800361:
      'Customer not allowed for this Product Insurance. [var] Expire Age Reached',
    E800362:
      'Customer not allowed for this Product Insurance. [var] Account Blocked',
    E800363:
      'Customer not allowed for this Product Insurance. [var] Account In Charge Off',
    E800364: 'Customer not allowed for this Product Insurance. [var] Others',
    E800365:
      'Customer not allowed for this Product Insurance. [var] Currency Mismatch',
    E800366:
      'Customer not allowed for this Product Insurance. [var] Number of Cancellation Date Reached',
    E800367:
      'Customer not allowed for this Product Insurance. [var] Maximum Age Exceeded',
    E800368:
      'Customer not allowed for this Product Insurance. [var] Minimum Age Not Met',
    E800369: 'Customer not allowed for this Product Insurance. [var] Others',
    E800370:
      'Customer not allowed for this Product Insurance. [var] Account Blocked - Permanent',
    E800371:
      'Customer not allowed for this Product Insurance. [var] Account Closed',
    E800372:
      'Customer not allowed for this Product Insurance. [var] Request from Customer',
    E800373:
      'Customer not allowed for this Product Insurance. [var] Maximum Coverage Amount Exceeded',
    E800374:
      'Customer not allowed for this Product Insurance. [var] Request of Underwriter',
    E800375:
      'Customer not allowed for this Product Insurance. [var] Other Reasons',
    E800376:
      'The customer is already subscribed to the requested Product Insurance',
    E800377: 'The customer is already have an active Product Insurance',
    E800378: 'Neither override maximum count or value is specified',
    E800379:
      'Invalid value [var] for [var] override. Override should be positive or -1 if no limits should be applied',
    E800380: 'Invalid [var] date. Error [var]',
    E800381: 'Number of cycle [var] not reached',
    E800382: 'Invalid Expiry date [var] provided for temp limit',
    E800383: 'Temp limit [var] is less or equal to current credit limit [var]',
    E800384:
      'Temp limit currency [var] is different than current account currency [var]',
    E800385:
      'Override ammount is not allowed for account, either MAXOVRRDAMT or MAXOVRRDCRLMPRCNT is equal to 0',
    E800386:
      'Override ammount [var] is greater than Maximum override amount or Maximum override credit limit percentage ',
    E800387: 'Currency [var] not allowed to be added',
    E800388: 'There is no unlinked currency for this card [var]',
    E800389: 'Institution with id [var] not found',
    E800390: 'Institution with code [var] not found',
    E800391: 'Currency with code [var] not found',
    E800392: 'Currency with alpha code [var] not found',
    E800393: 'Branch with id [var] not found',
    E800394: 'Branch [var][var] not found',
    E800395: 'Country with code [var] not found',
    E800396: 'Country with alpha code 3 [var] not found',
    E800397: 'Card product with id [var] not found',
    E800398: 'Card product with code [var] not found',
    E800399: 'Category Card Issuance with id [var] not found',
    E800400: 'Category Card Issuance [var] under institution [var] not found',
    E800401: 'Card format with id [var] not found',
    E800402: 'Card format with iid [var] not found',
    E800403: 'MSC Entry for [var][var] not found',
    E800404: 'Card program with id [var] not found',
    E800405:
      'Card program with reference [var] under institution [var] not found',
    E800406: 'Commission Category with id [var] not found',
    E800407: 'Commission Category with value [var] not found',
    E800408: 'Issuer Risk Category with id [var] not found',
    E800409: 'Issuer Risk Category with value [var] not found',
    E800410: 'Issuer Fee Category with id [var] not found',
    E800411: 'Issuer Fee Category with value [var] not found',
    E800412: 'Issuer Cyclic Fee Category with id [var] not found',
    E800413: 'Issuer Cyclic Fee Category with value [var] not found',
    E800414: 'Pin offset configuration for bin [var] not found',
    E800415: 'Card Design with id [var] not found',
    E800416:
      'Card design with reference [var] under institution [var] not found',
    E800417: 'Locale [var] specified not found',
    E800418: 'Block Code [var] not found',
    E800419: 'Card product X for card product ID [var] not found',
    E800420: 'Item category [var] not found',
    E800421: 'Customer with id [var] not found',
    E800422: 'Customer [var][var] not found',
    E800423: 'Customer Segment with id [var] not found',
    E800424:
      'Customer segment with value [var] under institution [var] not found',
    E800425: 'Customer with id number [var] under institution [var] not found',
    E800426:
      'Multiple customers with the id number [var] under institution [var] found!',
    E800427:
      'Customer with Extended Code [var] under institution [var] not found',
    E800428:
      'Muliple cusotmers with extended code [var] under instituion [var] are found',
    E800429: 'Customer code [var] and id number [var] specified are not linked',
    E800430:
      'Customer code [var] and extended customer code [var] specified are not linked',
    E800431:
      'Customer ID Number [var] and extended customer code [var] specified are not linked',
    E800432: 'Account with id [var] not found',
    E800433: 'Account [var][var][var] not found',
    E800434: 'Account status [var] not found',
    E800435: 'Account type [var] under institution [var] not found',
    E800436: 'Extended Account for account with id [var] not found',
    E800437: 'Account [var][var] not found',
    E800438: 'No cards linked to account [var] found',
    E800439: 'Account with sadad id [var] under institution [var] not found',
    E800440:
      'Multiple accounts with the sadad id [var] under institution [var] found!',
    E800441: 'Card with id [var] not found',
    E800442: 'Card with vpan [var] not found',
    E800443: 'Card with pan [var] not found',
    E800444:
      'Card expiry date provided [var] does not match either current or old expiry date of the card',
    E800445: 'Card status [var] not found',
    E800446: 'Extended Card record for card with id [var] not found',
    E800447:
      'Card with display pan [var] and account number [var][var] not found',
    E800448: 'Card batch [var] not found',
    E800449:
      'Pin Mailer format for product not found. Please make sure the product is configured correctly',
    E800450: 'Address for customer with id [var] not found',
    E800451: 'Address for card with id [var] not found',
    E800452: 'City [var] not found',
    E800453: 'District [var] not found',
    E800454: 'Entity with code [var] not found',
    E800455: 'Entity with id [var] not found',
    E800456: 'Entity status with id [var] not found',
    E800457: 'Context code [var] type [var] not found',
    E800458: 'Scope description [var] type [var] not found',
    E800459: 'Fee [var] not defined',
    E800460: 'Application Status [var] not found',
    E800461: 'Application Type [var] not found',
    E800462: 'Application Details with id [var] not found',
    E800463: 'Application with number [var] under institution [var] not found',
    E800464:
      'Application with external number [var] under institution [var] not found',
    E800465: 'Process control with id [var] not found',
    E800466:
      'Process control with code [var] under institution [var] not found',
    E800467: 'Process Stage with id [var] not found',
    E800468:
      'Process Stage [var] under process control [var] institution [var] not found',
    E800469: 'Card for application with id [var] not found',
    E800470: 'Card for application with number [var] not found',
    E800471: 'Account for application with id [var] not found',
    E800472: 'Customer for application with id [var] not found',
    E800473: 'Application for card with id [var] not found',
    E800474: 'Application for account with id [var] not found',
    E800475: 'Application for customer with id [var] not found',
    E800476: 'Cycle [var] under institution [var] not found',
    E800477: 'Charge profile [var] under institution [var] not found',
    E800478: 'CCS Scheme [var] under profile [var] institution [var] not found',
    E800479: 'CCS account with id [var] not found',
    E800480:
      'CCS account [var] under institution [var] with currency [var] not found',
    E800481: 'CCS account [var] under institution [var] not found',
    E800482: 'Direct debit rule with id [var] not found',
    E800483: 'Payment plan set with id [var] not found',
    E800484:
      'CCS Payment Plan Set [var] currency [var] under institution [var] not found',
    E800485: 'CCS Payment Plan with id [var] not found',
    E800486:
      'CCS Payment Plan for account id [var] transaction id [var] not found',
    E800487:
      'direct debit rule for account with number [var] and currency [var] not found',
    E800488: 'Credit account for card [var] not found',
    E800489:
      'Payment plan schedule for account with id [var] and date greater than [var] not found',
    E800490:
      'Scheme migration for profile [var, from scheme [var] and institution id [var] not found',
    E800491: 'Insurance product with id [var] not found',
    E800492:
      'Insurance product with code [var] under institution [var] not found',
    E800493: 'Insurance Product status [var] not found',
    E800494: 'CCS Item with id [var] not found',
    E800495: 'CCS Statement with id [var] not found',
    E800496: 'CCS Limit change rules with id [var] not found',
    E800497: 'CCS Limit change rules for scheme [var][var][var] not found',
    E800498: 'CCS Scheme X with id [var] not found',
    E800499: 'CCS Scheme X for scheme [var][var][var] not found',
    E800500: 'Fee Set [var][var] not found',
    E800501:
      'CCS Account with sadad id [var] under institution [var] not found',
    E800502:
      'Multiple ccs accounts with the sadad id [var] under institution [var] found!',
    E800503: 'Payment Holiday for profile [var] not found',
    E800504: 'CCS Temporary Limit rules with id [var] not found',
    E800505: 'CCS Temporary Limit rules for scheme [var][var][var] not found',
    E800506: 'CCS Threshold Cycle with id [var] not found',
    E800507: 'CCS Threshold Cycle [var][var] not found',
    E800508: 'Product for ccs account [var] not found',
    E800509: 'Product for account [var] not found',
    E800510: 'CCS Auto Debit for account with ID [var] not found',
    E800511: 'ID number [var] not found',
    E800512: 'Pin type [var] for card [var] pin type not found',
    E800513: 'Pending authorization requested not found',
    E800514: 'Transaction Log with id [var] not found',
    E800515: 'Fee Operation [var] not found',
    E800516: 'Fee Operation with id [var] not found',
    E800517: 'OTP configuration with code [var] not found',
    E800518: 'Payments for ccs account id [var] not found',
    E800519:
      'Additional Fields with reqCode [var] and fieldCode [var] not found',
    E800520: 'Additional Fields with requestCode [var] not found',
    E800521: '[var]',
    E800522: 'Failed to encrypt pan [var]',
    E800523: 'Failed to decrypt pan [var]',
    E800524:
      'Invalid number of cards [var] requested. Number of cards should be strictly positive',
    E800525:
      'Encounterd error while generating cards. Only [var] cards generated, requested [var]',
    E800526: 'Payment holiday is not allowed for profile [var]',
    E800527:
      'Account has delinquency [var] greater than maximum [var] allowed for payment holiday',
    E800528: 'Account [var] is already in payment holiday',
    E800529:
      'Payment holiday requested number of cycles [var] exceeds maximum [var] allowed for prorfile',
    E800530:
      'Account [var] already has a payment holiday that expires on [var]',
    E800531:
      'Attempt to cancel payment holiday for an account which does not have one',
    E800532: 'Payment holiday to cancel for account not found',
    E800533: 'Payment holiday for account already expired on [var]',
    E800534: 'Card status [var] not allowed for Pin Set/Update',
    E800535: 'Card has status [var] canceled, Pin Set/Update not allowed',
    E800536:
      'Default account for card has a canceled status, Pin Set/Update not allowed',
    E800537: 'Pin Type [var] is not allowed for card [var]',
    E800538: 'Duplicate Pin for card [var]',
    E800539:
      'Attempt to reset pin tries for card [var] but card does not have a pin',
    E800540: 'Pin tries for card [var] are already reset',
    E800541: 'Card [var] has already a pending pin mailer',
    E800542:
      'Attempt to validate the old pin when the card does not have a pin',
    E800543: 'Attempt to set an override for a non-existent threhsold [var]',
    E800544:
      'An intersection for date range [var] to [var] is found for the specified card',
    E800545:
      'No Risk preferences for date range [var] to [var] is found for the specified card',
    E800546: 'Database Error on [var]',
    E800547: 'Database Error. [var] record with [var] locked',
    E800548: 'External System Error [var]',
    E800549: 'System Error [var]',
    E800550: 'Temporary limit not allowed for type id [var] and Scheme [var]',
    E800551:
      'Temporary limit not allowed for Segment id [var] and Scheme [var]',
    E800552:
      'Temporary limit not allowed. Max allowed days [var] is greater than allowed [var]',
    E800553:
      'Temporary limit not allowed. Account created from [var] is less than [var]',
    E800554:
      'Temporary limit not allowed. Account delinquency level [var] and the maximum allowed [var]',
    E800555:
      'Temporary limit not allowed. Account ID [var] should have minimum [var] issued statements and he has [var]',
    E800556:
      'Temporary limit not allowed. Account id [var] Already has temporary limit',
    E800557:
      'Temporary limit not allowed. Account id [var] has application block code [var]',
    E800558:
      'Temporary limit not allowed. Account was delinquent from [var] days and it should not be delinquent from [var] days',
    E800559: 'Failed calling tuxedo service [var]',
    E800560: 'Failed calling tuxedo service [var]. Error Returned [var][var]',
    E800561: 'Unknown Tuxedo Field [var]',
    E800562: 'Failed changing tuxedo field [var][var] to [var]',
    E800563: 'Unknown field id [var]',
    E800564:
      'Failed connecting to txuedo when calling service [var]. Error [var]',
    E800565: 'Account for required pending authorization not found',
    E800566: 'Duplicate transaction for card [var] aprvlcode [var] date [var]',
    E800567: 'Unable to find account',
    E800568: 'Unable to find card',
    E800569: 'More than one account of the specified currency exists',
    E800570: "Can't find linked account of the currency  specified",
    E800571:
      "Can't unload account for which account item logging is not enabled on the account type",
    E800572:
      "Can't unload an account with outstanding balance holds.  Holds must be cleared before unloading is allowed.",
    E800573: "Can't unload, Account has negative balance of [var]",
    E800574: 'Bad account status [var] specified',
    E800575: 'Account is not linked to card',
    E800576: "Can't find a card linked to the account",
    E800577: 'No funds on the account to unload',
    E800578: 'Unspecified Error',
    E800579:
      'Attempt to update the old card status when no old card plastic for [var] exists',
    E800580: 'Status transition from [var] to [var] is not allowed',
    E800581:
      "Attempt to udpate the card printing status for card [var] when it's not pending printing",
    E800582: 'Card [var] already has the requested status [var]',
    E800583: 'Missing mandatory parameter [var]',
    E800584:
      'Field [var] has value [var] with length [var] less than minimum allowed [var]',
    E800585:
      'Field [var] has value [var] with length [var] greater than the maximum allowed [var]',
    E800586:
      'Field [var] has value [var] greater than the maximum allowed [var]',
    E800587: 'Field [var] has value [var] less than the minimum allowed [var]',
    E800588: 'Invalid value [var] for [var]',
    E800589: 'Invalid value [var] for [var]. Supported values [var]',
    E800590: 'Field [var] is not allowed for update',
    E800591: 'Validation Error [var]',
    E800592:
      'Invalid [var] Date Range Provided. Date End [var] is before Date Start [var]',
    E800593:
      'Invalid [var] Amount Range Provided. Amount High [var] is less than Amount Low [var]',
    E800594:
      'The [var] exclusion list contains all inclusion list entries. No results will be returned',
    E800595: 'Scope description [var] not allowed for service [var]',
    E800596:
      'Invalid [var] Time Range Provided. Time End [var] is before Time Start [var]',
    E800597:
      'Commercial Registration number or entity Number must be 10 digits',
    E800598: 'Commercial Registration Entity Number must be in valid format',
    E800599: 'Input data is required',
    E800600: 'Unable to Process the Request',
    E800601: 'Internal Error',
    E800602: 'Validation Failed',
    E800603: 'This member balance is insufficient for redemptions',
    E800604:
      'This member balance is lower than the minimum points balance required',
    E800605: 'Invalid OTP',
    E800606: 'Invalid OTP. OTP was resent, please check it again',
    E800607: 'OTP is expired',
    E800608: 'Transaction Failed {Reasons}',
    E800609: 'Store is invalid',
    E800610: 'User does not exist',
    E800611: 'General API Error',
    E800612:
      'Cannot pass the security checks that are required by the target API or operation, Enable debug headers for more details',
    E800613: 'INTERNAL - DEFAULT ERROR CODE . NOT RETURNED TO POE',
    E800614: 'Required field missing',
    E800615: 'Receiver address required',
    E800616: 'Photo ID required',
    E800617: 'Legal ID required',
    E800618: 'Sender bank account required',
    E800619: 'Receiver 2nd last name required',
    E800620: 'Receiver phone required',
    E800621: 'Frequent customer card number required',
    E800622: 'AgencyID required',
    E800623: 'An amount field is required',
    E800624: 'Third party information is required',
    E800625: 'A state or country code is required',
    E800626: 'Receivers name required',
    E800627: 'Receiver Agent ID required',
    E800628: 'Customer Receive Number required',
    E800629: 'Receiver City required',
    E800630: 'DS_HD Profile or Addr required',
    E800631: 'Sender information is required',
    E800632: 'Product variant is required',
    E800633: 'Service offering is required',
    E800634: 'Receive code is required',
    E800635: 'Agency information is required',
    E800636: 'Fee amount is required',
    E800637: 'Validate account number is required',
    E800638: 'Sender phone is required',
    E800639: 'Required field missing - Mainframe',
    E800640: 'Receiver name not allowed.',
    E800641: 'Card expiration date required.',
    E800642: 'Card expiration date not allowed.',
    E800643: 'Card swiped not allowed.',
    E800644: 'Provide a search criteria.',
    E800645: 'Expiration date cannot be in the past',
    E800646: 'Invalid expiration month',
    E800647: 'Biller Account Number required.',
    E800648: 'Indicate whether card was swiped.',
    E800649: 'Invalid Purpose Of Fund.',
    E800650: 'Invalid Source Of Fund.',
    E800651: 'Occupation required',
    E800652: 'Personal ID2 required',
    E800653: 'Please enter the last/family name.',
    E800654:
      'Please entering missing suffix details or change suffix selection to something other than "Other".',
    E800655: 'State / Province entry is invalid, please fix',
    E800656: 'Please enter Postal Code.',
    E800657: 'Receiver phone country code required',
    E800658: "Please select the receiver's relationship to the sender.",
    E800659: 'Personal ID1 required',
    E800660: 'Sender phone country code required',
    E800661: 'Sender primary phone is required',
    E800662: 'Please specify the Issue Year.',
    E800663: 'Please specify the year of expiration.',
    E800664: 'Please select a source of funds.',
    E800665:
      'Please specify the source of funds or remove selection of "Other".',
    E800666: 'Please select a Purpose of Transaction.',
    E800667:
      'Please specify the Purpose of Transaction or remove selection of\n',
    E800668: 'Please select an Occupation.',
    E800669: 'Please specify the Occupation or remove selection of "Other".',
    E800670:
      'The postal code does not match the format of the selected country.',
    E800671: 'Please enter the first name',
    E800672: 'Please validate sender does not have a Second Last Name.',
    E800673: 'Cancel Reason code required',
    E800674: 'Refund Reason code required',
    E800675: 'Reversal Reason code required',
    E800676:
      'Please enter the First Name if the customer has one or continue with the transaction.',
    E800677: 'A disallowed field has been set.',
    E800678: 'Test question/answer not allowed',
    E800679: 'MessageField1 or MessageField2 not allowed',
    E800680: 'Directions fields not allowed',
    E800681: 'Receiver address not allowed',
    E800682: 'Only one amount field is allowed',
    E800683: 'Receiver Address Lines 2 and 3 not allowed',
    E800684: 'Fee amount must be send amount excluding fee',
    E800685: 'Agency information is not allowed',
    E800686: 'Validate account number field is not allowed',
    E800687: 'Sender name fields are not allowed',
    E800688: 'Then  entered  field  is  less  than  the minimum amount allowed',
    E800689: 'Then  entered  field  is  more  than  the maximum amount allowed',
    E800690: 'Please enter a positive value',
    E800691: 'The correct amount of data was not entered',
    E800692: 'The correct amount of data was not entered',
    E800693:
      'An error has occurred with this transaction please call MoneyGram',
    E800694: 'Please call MoneyGram for more information.',
    E800695:
      'An error has occurred with this transaction please call MoneyGram',
    E800696:
      'Customer is not enrolled in\nSafeLink. Have customer call SafeLink at 1-855-693-6294.',
    E800697:
      'Transaction Failed. Payment for this customer cannot exceed $1.75.',
    E800698:
      'Transaction Failed. Payment for this customer cannot exceed $3.50.',
    E800699:
      'Transaction Failed. Payment for this customer cannot exceed $5.25.',
    E800700: 'UNABLE TO PROCESS. TRANSACTION IS ON HOLD',
    E800701: 'Request timed out error message number from realtime validation.',
    E800702: 'Full  payment of  {0}  (current  balance due) is required.',
    E800703: 'Max payment is {0} (prepayment limited to {1} months charges).',
    E800704: 'Payment cannot be accepted right now.  Please call {0}.',
    E800705: 'Name given does not match account number. Name on file is {0}.',
    E800706:
      'Balance due $0. Your next bill will be available {0} and due {1}.',
    E800707: 'You need to pay your exact amount due which is {0} USD.',
    E800708: 'Payment due date lapsed',
    E800709: 'Unable to load amount onto account, please call {0}.',
    E800710: 'Minimum load amount is {0}.',
    E800711: 'Maximum load amount is {0}.',
    E800712: 'Account Found, Limited exceeded.',
    E800713: 'Invalid Session.',
    E800714: 'Account is deactive',
    E800715: 'Amount must be {0}.',
    E800716: 'Amount must be {0} to {1}.',
    E800717: 'Account not found.',
    E800718: 'Account number not found or is not prepaid.',
    E800719: 'Account number is invalid.',
    E800720: 'Product not available for account/phone number.',
    E800721: 'Account limit has been reached.',
    E800722: 'Account is disabled or blocked.',
    E800723: 'Target phone number is blocked.',
    E800724: "Top up will exceed target phone's allowed limit.",
    E800725: "Target phone's credit has exceeded limit.",
    E800726: 'Invalid service class for account.',
    E800727: 'Service not available for account.',
    E800728: 'Top up cannot be applied to this phone number.',
    E800729: 'Top up failed because the mobile operator returned an error.',
    E800730: 'Top up failed because the mobile operator is not available.',
    E800731: 'A biller error occurred when processing the transaction.',
    E800732: 'Unable to accept payment. Account balance limit exceeded.',
    E800733: 'Unable to accept payment. Amount too large or too small.',
    E800734: 'Unable to accept payment. Weekly load limit exceeded.',
    E800735: 'Duplicate reference number. Reinitiate transaction.',
    E800736:
      'Repeated account and amount. Retry in a few minutes or different amount.',
    E800737:
      'MPESA is not available due to a system outage.  Please try again later',
    E800738:
      'Service only available to MPESA customers, mobile not MPESA number',
    E800739: 'Promotion cannot be used with this send currency.',
    E800740: 'Invalid Send amount for this Promotion Code.',
    E800741: 'Product or delivery option not valid for this Promotion Code.',
    E800742:
      'Promotion not accepted at this\nlocation. Please confirm promotion details.',
    E800743:
      'Promotion is not valid for this destination. Please confirm\npromotion details.',
    E800744: 'Agent Local Time must be entered on PO request.',
    E800745: 'Original Fee is less than Promotional Fee.',
    E800746: 'Consumer has met transaction limits.',
    E800747:
      'You have reached your maximum transfer amount limits to China. Your transaction cannot be processed at this time. Contact MoneyGram for questions.',
    E800748: 'Consumer has met transaction limits.',
    E800749:
      'The requested transaction amount exceeds the allowable corridor limit.',
    E800750: 'Consumer may contact MoneyGram for questions.',
    E800751:
      'Consumer exceeded receive limit of 30 trxs/year and may contact sender.',
    E800752:
      'Transaction available for refund only. Sender may contact MGI\nCustomer Care to request a refund.',
    E800753: 'Invalid account length.',
    E800754: 'Invalid Minimum/Maximum value.',
    E800755: 'Invalid Data type.',
    E800756: 'Account not on File.',
    E800757: 'Invalid check digit.',
    E800758: 'Real time validation failed.',
    E800759: 'Regular-Expression test failed.',
    E800760: 'Invalid format. Cannot begin with indicated value.',
    E800761: 'Invalid format. Cannot end with indicated value.',
    E800762: 'Invalid format. Cannot contain the specified characters.',
    E800763: 'Invalid account error message number from realtime validation.',
    E800764: 'Invalid amount error message number from realtime validation.',
    E800765:
      'Phone number field cannot contain a string of repeating numeric characters (for example 8888888).',
    E800766: 'Customer must be at least 18 years old to send money.',
    E800767: 'Customer must be at least 18 years old to receive money.',
    E800768:
      'Maximum single transaction amount for a receiver between 12 and 17 years of age is $249 USD. Inform receiver to have sender resend lower transaction amount.',
    E800769: 'Name fields cannot begin with a special character.',
    E800770:
      'The occupation field can only contain letters (A-Z), slash (/), comma (,) and\nparenthesis ().',
    E800771:
      "This service does not support transactions to sender's own account.",
    E800772: 'Name fields must contain at least one letter (A-Z).',
    E800773: 'Postal code must be 8 digits - NNNNNNNN.',
    E800774: 'Customer must be at least 14 years of age to send money.',
    E800775: 'Customer must be at least 14 years of age to receive money.',
    E800776: 'Customer must be at least 15 years old to receive money.',
    E800777: 'System busy - please try again in 15 minutes',
    E800778:
      'We are experiencing intermittent system issues - please try again in a few minutes',
    E800779: 'NOT OK for AGENT',
    E800780:
      'System Error, you are using an unauthorized service. Please contact the TSC',
    E800781: 'Phone number is not a valid format. Please enter again.',
    E800782: 'Service not available in country.',
    E800783: 'REQUESTING AGENT IS NOT THE SAME AS RECEIVE AGENT.',
    E800784:
      'TOO MUCH TIME HAS ELAPSED FOR THIS TRANSACTION TO BE REVERSED. PLEASE CONTACT CUSTOMER SUPPORT FOR MORE INFORMATION.',
    E800785:
      "City field can only contain letters (A- Z), period (.), apostrophe (') or dash (-).",
    E800786:
      "The name can only contain letters (A- Z), dashes (-), periods (.) and\napostrophes (').",
    E800787: 'Photo ID Expiration month cannot be less than current month.',
    E800788: 'Photo ID expiration month must be between 01 and 12.',
    E800789: 'Invalid payment type code',
    E800790: 'Invalid currency code',
    E800791: '6000 error levels are related to promotion info',
    E800792:
      'Promotion Code not found. Please review code and reenter if necessary.',
    E800793:
      'Promotion Code not currently active. Please confirm the promotion details.',
    E800794:
      'Promotion Code no longer active. Please confirm the promotion details.',
    E800795:
      'Promotion not accepted at this location. Please confirm promotion details.',
    E800796: 'Duplicate Promotional Code entered.',
    E800797:
      'Promotion is not valid for this destination. Please confirm\npromotion details.',
    E800798: 'Occupation can only contain Roman characters.',
    E800799: 'Birth City can only contain Roman characters.',
    E800800: 'Personal ID1 issue city can only contain Roman characters.',
    E800801: 'Personal ID2 issue city can only contain Roman characters.',
    E800802: 'Proof of funds can only contain Roman characters.',
    E800803:
      'Transaction amount exceeds the maximum receive amount for AZ. Sender will need to obtain refund and send smaller amount.',
    E800804: 'Purpose of Transaction can only contain Roman characters.',
    E800805: 'Source of Funds can only contain Roman characters.',
    E800806: 'Transaction Type is invalid.',
    E800807: 'Channel Type is invalid.',
    E800808: 'Target Audience is invalid.',
    E800809: 'Destination State is Invalid.',
    E800810: 'POE Type is invalid.',
    E800811: 'Sender secondary phone country code is Optional.',
    E800812: 'Sender secondary phone is Optional.',
    E800813: 'Sender Secondary SMS enabled is Optional.',
    E800814: 'Transaction SMS Notification Optin is Optional.',
    E800815: 'Destination State is Required.',
    E800816: 'Please enter a phone country code.',
    E800817: 'Email Id is an Optional field.',
    E800818:
      'Only letters (A-Z) and these\ncharacters are allowed: /,() in the Occupation field.',
    E800819:
      'Occupation must contain at least two letters (A-Z) as the first two characters.',
    E800820: 'Postal code must match the following\n- AI2640.',
    E800821: 'Postal code must be 4 digits - NNNN.',
    E800822: 'Postal code must be 8 digits - NNNNN-NNN.',
    E800823: 'Postal code must be 5 digits - NNNNN.',
    E800824: 'Postal code must be 7 digits - NNNNNN.',
    E800825: 'Postal code must be 2 digits - NN.',
    E800826: 'Postal code must be 4 or 7 digits.',
    E800827: 'Postal code must be 5 - 7 characters.',
    E800828: 'Postal code must be 6 digits - NNNNNN.',
    E800829:
      'Postal code must match the following format - LCNNNNN (LC followed by 5 digits).',
    E800830: "Flag indicating need to call RTPS realtime - DON'T DISPLAY.",
    E800831: 'Reserved for Layer 7 to display webADM error back to client.',
    E800832:
      'Postal code must match the following\nformat - VCNNNN (VC followed by 4 digits).',
    E800833: 'Customer must be at least 12 years old to receive money.',
    E800834: 'Customer must be at least 16 years old to send money.',
    E800835: 'Customer must be at least 16 years old to receive money.',
    E800836: 'Customer must be at least 17 years old to send money.',
    E800837: 'Customer must be at least 17 years old to receive money.',
    E800838:
      'The expiration year entered is in the past. Please verify the year is correct. If it is, the ID has expired and is no longer valid.',
    E800839: 'The year of expiration is not a valid year.',
    E800840:
      'Only letters (A-Z) are allowed in the "Other" Source of Funds Field.',
    E800841:
      'Other Source of Funds must contain at least two letters (A-Z) as the first 2 characters.',
    E800842:
      'Only letters (A-Z) are allowed in the "Other" Purpose of Transaction Field.',
    E800843:
      'Other Purpose of Transaction must contain at least two letters (A-Z) as the first two characters.',
    E800844: 'Only letters (A-Z) are allowed in the "Other" Occupation Field.',
    E800845:
      'Other Occupation must contain at least two letters (A-Z) as the first two\ncharacters.',
    E800846: 'Invalid Email ID.',
    E800847:
      'Name field cannot start with a special character. Begin name with an alpha character.',
    E800848: 'The suffix must be at least one letter (A-Z).',
    E800849: 'PO Box not allowed',
    E800850: 'Please select State/Province of Birth.',
    E800851: 'State of province birth other should have 2 character entry.',
    E800852: 'Please specify "Other" State/Province of Birth.',
    E800853: 'Please specify the Country of Birth.',
    E800854: 'Please specify the Citizenship at Birth.',
    E800855: 'Citizenship & Dual Citizenship cannot be the same.',
    E800856: 'Please specify the primary Country of Citizenship.',
    E800857: 'Country code is required.',
    E800858: "Please select the sender's relationship to the receiver.",
    E800859: 'Please specify "Other" Relationship to Receiver.',
    E800860: 'Please specify "Other" Relationship to Sender.',
    E800861: 'Consumer is over 125 years old, please re-enter date of birth.',
    E800862: 'The Date of Birth format is not valid.',
    E800863: 'Year of Birth is required.',
    E800864: 'Valid Year of Birth is required.',
    E800865: "Please select consumer's gender.",
    E800866: 'Please select Country.',
    E800867: 'Please select a proof of funds.',
    E800868:
      'Please specify the proof of funds or remove the "Other" selection.',
    E800869:
      'Only letters (A-Z) are allowed in the "Other" Proof of Funds Field.',
    E800870:
      'Other Proof of Funds must contain at\nleast two letters (A-Z) as the first 2 characters.',
    E800871: 'Transaction Type not allowed.',
    E800872: 'Name can only contain Roman characters.',
    E800873: 'Name Suffix can  only contain  Roman characters.',
    E800874: 'Address can only contain Roman characters.',
    E800875: 'City can only contain Roman characters.',
    E800876:
      'Transaction expired and cannot be received. Sender must call MoneyGram for refund.',
    E800877: 'EXCEPTION TRANSACTION, NOT AVAILABLE FOR FORMLESS RECEIVE',
    E800878:
      'CANNOT PROCESS. DO NOT\nCOLLECT FUNDS.  Customer contact MoneyGram.',
    E800879:
      'This transaction is not currently available. Please inform the sender contact MoneyGram customer service for assistance.',
    E800880: 'Confirmation number has already been used for a transaction',
    E800881: 'Confirmation number is not valid for this type of transaction',
    E800882: 'Transaction has already been submitted for the same session ID',
    E800883:
      'Only alpha, numeric and certain special characters (#./\'-,()") are permitted in address line 1 and 2 fields.',
    E800884: 'Only numeric characters are allowed in Phone Number field.',
    E800885: 'Field Contains Invalid Entry.',
    E800886: 'Invalid phoneCountryCode.',
    E800887:
      'MoneyGram has rejected this\ntransaction to protect the consumer. Do not collect funds.',
    E800888:
      'This transaction has been rejected by MoneyGram.  The money will be refunded to the sender',
    E800889:
      'This transaction cannot be received. The money will be refunded to the\nsender.',
    E800890: 'One or more request parameters were either missing or invalid',
    E800891: 'No consumer profile matched your request',
    E800892: 'No personal ID matched your request',
    E800893:
      'You have exceeded max number of attempts allowed for personal ID\nverification',
    E800894: 'Name cannot start with special character.',
    E800895: 'The address must contain at least 5 characters.',
    E800896: 'The address must contain at least one letter (A-Z).',
    E800897:
      'The address must not contain a string of repeating special characters (for example #### or /////).',
    E800898:
      'A dash (-) is the only permitted special character in the postal code.',
    E800899:
      'Please enter Phone Number if the customer has one or continue with the transaction.',
    E800900: 'Phone Number is too short.',
    E800901: 'Confirm the birthdate entered is correct.',
    E800902: 'Consumer must be over 16 years of age to do a transaction',
    E800903:
      "The two ID's are the same. Please provide a different form of identification for the second ID.",
    E800904: 'The issue year of the ID cannot be in the future.',
    E800905: 'Valid year of Issue ID Validation is required.',
    E800906:
      'Address search requires a Street Address, City, First Name, Last Name, and Country.',
    E800907:
      'Along with name, either an Address,\nPhone, or Date of Birth must be supplied.',
    E800908:
      'Multiple Search Criteria provided. Please select only one search criteria',
    E800909:
      'Multiple Search Criteria provided. Please select only one search criteria',
    E800910: 'Wild Card Searches are not allowed',
    E800911: 'Last 4 of the ID must be provided',
    E800912:
      'Either Last Name or Phone Number has to be supplied with Date of Birth',
    E800913: 'Please provide Occupation.',
    E800914:
      'Name entered does not match name on profile.  Create a new profile, or call the support number to edit name.',
    E800915: 'Too many results returned. Please narrow your search.',
    E800916:
      'Unable to find consumer profile. Try another criteria or create new profile.',
    E800917:
      'Email address is required to choose email as a notification type. Please provide an email address or change notification selection.',
    E800918:
      'Mobile Phone is required to choose Text as a notification type. Please provide a mobile phone number or change notification selection.',
    E800919: 'City name is not recognized. Please enter a valid City.',
    E800920: 'Address validation failed. Please enter valid address.',
    E800921:
      'Plus Enrollment requires a marketing\nopt in. Please select Email or SMS marketing',
    E800922:
      'Receipt language configuration is incorrect. Call Technical support for assistance. (Code: 4000, Field:primaryReceiptLangauge)',
    E800923: "Receipt language provided is not configured in agent's profile",
    E800924: 'Transaction is not ready to commit',
    E800925: 'State regular version does not exist',
    E800926: 'Invalid mgiTransactionSessionID',
    E800927: 'Invalid Reference Number for mgiTransactionSessionID',
    E800928: 'One or more field values had changed',
    E800929:
      'Secondary receipt language cannot be English for agents in the US and US territories',
    E800930: 'FormFree staging not allowed for UBP or Prepaid Services',
    E800931: 'Language Not Supported',
    E800932: 'Commit not allowed during FormFree staging',
    E800933: 'MGI Plus number is not allowed',
    E800934: 'Invalid Photo/Legal ID Number.',
    E800935: 'Receive amount exceeds the\nmaximum amount for this destination.',
    E800936:
      'The maximum receive amount for this delivery option is\n%AMOUNT_CURRENCY%. If you\nwish to use this option the send amount must be lowered.',
    E800937: 'Receive amount less than minimum amount for this destination.',
    E800938:
      'Minimum Receive Amount in\n%DESTINATION_VALUE% is\n%AMOUNT_CURRENCY%',
    E800939: 'Transaction cannot be amended due to holds.',
    E800940:
      'Credit card numbers are not allowed in this field. Please enter the name of the biller instead.',
    E800941:
      'The IBAN entered is not valid. Please check the IBAN and try again.',
    E800942:
      'Please enter either a Payment Reference Number OR a Payment\nDescription.',
    E800943: 'This biller is not payable through MoneyGram.',
    E800944: 'Send Limit Exceeded',
    E800945: 'Please enter either third party org OR third party name',
    E800946:
      'This transaction is not available to be received.  Please inform the receiver to have their sender contact MoneyGram customer service for assistance.',
    E800947:
      'This transaction cannot be processed due  to  a  country  restriction.    For additional  information  please  have the    sender    contact    MoneyGram customer service.',
    E800948:
      'This    transaction    cannot    be processed   due   to   a   country restriction.         For    additional information  please  inform  the receiver  to  have  their  sender contact  MoneyGram  customer service.',
    E800949:
      'Consumer has met corridor send\nlimits. Contact MoneyGram for questions',
    E800950:
      'You have reached your maximum transfer amount limits to China. Your transaction cannot be processed at this time. Contact MoneyGram for questions.',
    E800951: 'Receive incomplete. Check and resubmit consumer information.',
    E800952: 'Please call MoneyGram customer service center.',
    E800953:
      'This transaction is not currently available. Please inform the receiver to have their sender contact MoneyGram customer service for assistance.',
    E800954:
      'This transaction is not currently available. Please inform the receiver contact MoneyGram customer service for assistance.',
    E800955: 'KYD currency is not available at this time.',
    E800956: 'Domestic 10-minute service is not available.',
    E800957: 'Use Receive Code 15162',
    E800958: 'Use RC 8010 for APS Arizona Public Service payments.',
    E800959: 'Use RC 15524 for APS Arizona Public Service payments.',
    E800960: 'This biller is only available at Walmart',
    E800961: 'International send transactions are not permitted.',
    E800962: 'Selected receive currency not available',
    E800963: 'Selected currency is not available from this send location.',
    E800964: 'Use RC 9942 for Nebraska Public Power District (NPPD)',
    E800965: 'Amazon.com is not available at this agent location',
    E800966: 'Use RC 11628 for EMBUD payments.',
    E800967: 'Use RC 11629 for EBMUD NO FEE\npayments.',
    E800968: 'Prepaid card loads not accepted at this location via MoneyGram.',
    E800969: 'Request is missing required data.',
    E800970: 'Request type functionality is not available.',
    E800971: 'Country is not supported for Plus.',
    E800972: 'Invalid data.',
    E800973: 'Enrollement is not allowed.',
    E800974: 'Program type is not allowed.',
    E800975: 'Invalid Program Type.',
    E800976: 'Invalid Card Type.',
    E800977: 'Invalid Transaction Currency',
    E800978: 'Program name translation is missing.',
    E800979: 'Card type name translation is missing.',
    E800980: 'Program description translation is missing.',
    E800981: 'Enrollment not allowed.  Country mismatch error.',
    E800982:
      'Please select a method for receiving promotional materials from\nMoneyGram.',
    E800983:
      'Please   select   a   method   to   receive notice from MoneyGram.',
    E800984: 'Cannot enroll this Plus Number in the selected program type.',
    E800985: 'This is not a valid Plus Number. Please check the card.',
    E800986: "This Plus Number cannot be registered in consumer's country.",
    E800987: 'This Plus Number has already been activated.',
    E800988:
      'Activation of a Plus Card from a MoneyGram Plus Pack is not allowed.',
    E800989:
      'A replacement card is not available for this Plus card because it is from a MoneyGram Plus Pack.',
    E800990: 'No matching receiver bank information found',
    E800991: 'Face Fee Indicator must be Y for the selected reason.',
    E800992: 'Face Fee Indicator must be N for the selected reason.',
    E800993: 'Plus Number is required for Plus Number Search.',
    E800994: 'Last Name is required for this search.',
    E800995:
      'Unable to send to this biller location. Try using the name search to find this\nbiller.',
    E800996: 'Delivery option not available.',
    E800997: 'Invalid receive country.',
    E800998: 'Use Receive Code 11629 for EBMUD Payments',
    E800999: 'Use Receive Code 11628 for EBMUD Payments',
    E801000:
      'The Overnight service is not available. Please select the 10 minute service to send the transaction.',
    E801001:
      'This country is not approved for Cash Payout Services sends and receives.',
    E801002: 'This product is not available.',
    E801003: 'This biller is not available in this state.',
    E801004: 'Not permitted from this Send Country',
    E801005: 'This country is temporarily unavailable.',
    E801006:
      'Due to local regulation acceptable payout currency in Argentina is only Argentina Peso',
    E801007: 'USD is not available in Guinea. Please send GNF.',
    E801008: 'Use RC 6646 for Southwest Gas payments.',
    E801009:
      "I'm sorry, this biller is currently not available at this location.",
    E801010: 'Only USD is available for internation transactions',
    E801011:
      'Due to local regulation acceptable payout currency in Dominican Republic is only DOP',
    E801012: 'Local currency sends are temporarily unavailable',
    E801013: "I'm sorry, this biller is currently not available.",
    E801014: 'Servizio ore7 non disponibile',
    E801015: 'Only USD is available for international transactions',
    E801016:
      'Due to compliance, ZAR is\nunavailable.  Please select a different currency.',
    E801017: 'Only HTG is available for domestic transactions',
    E801018:
      'El servicio 10 minutos no est¿isponible para env¿ nacionales. Por favor, utilice el servicio Hora 7.',
    E801019:
      "Servizio 10 minuti per transazioni verso l'Italia non disponibile. Si prega di selezionare il servizio 24 ore.",
    E801020: 'This option is not yet available',
    E801021: 'Paese di ricezione non disponibile',
    E801022: 'Transaction not Allowed',
    E801023:
      'В вашем отделении доступны\nмеждународные переводы только в долларах США.',
    E801024: 'Servizio non disponibile',
    E801025: 'Use Receive Code 12423 for PSEG Payments',
    E801026: 'Use Receive Code 15146',
    E801027: 'This biller is only available at CVS locations.',
    E801028: 'USD payout in Yemen is temporarily not Available',
    E801029: 'Optional field missing errors',
    E801030:
      'Entered Personal ID1 verification failed. Please provide full ID information',
    E801031:
      'Entered Personal ID2 verification failed. Please provide full ID information',
    E801032: 'Personal ID image data in the request were invalid',
    E801033: 'Value does not match our records',
    E801034: 'Value does not match input.  Please contact MoneyGram',
    E801035: 'Value is greater than maximum payout limit',
    E801036: 'Value does not match input. Value is:',
    E801037: "Value can't be verified",
    E801038: 'System Error. Please contact MoneyGram',
    E801039: 'Value is reduced due to service charge. Value is:',
    E801040: 'Item cannot be verified. Please contact MoneyGram',
    E801041: 'Item has been previously confirmed. Value is:',
    E801042: 'There is a stop payment flag on this Money Order. Value is:',
    E801043:
      'Money order account number is not authorized to do Money order verification with confirmation',
    E801044:
      'An invalid Money order serial number was entered. Please reenter.',
    E801045: 'System Error. Please contact MoneyGram',
    E801046: 'Money Order serial number not found. Please re-enter.',
    E801047: 'Initial Configuration Failed',
    E801048: 'State Controller not Found',
    E801049: 'Transaction State not Expected',
    E801050: 'Duplicate Transaction',
    E801051: 'Agent not configured for product',
    E801052: 'Transaction not found',
    E801053: 'Transaction Event Expired',
    E801054: 'Invalid Biller Setup',
    E801055: 'Transaction Control - error unknown',
    E801056:
      'Maximum Number of Returned billers exceeded.  Please narrow search using Biller Name and Industry (if available) (AC error 1500).',
    E801057: 'Invalid search type',
    E801058: 'Account Nickname contains an account number.',
    E801059: 'Boost - Only available at Wal-Mart',
    E801060: 'Some billers are not available due to regulatory restrictions',
    E801061:
      '2-3 Day Service is not available for this agent, check for other service levels to pay this biller',
    E801062: 'This biller is currently not available at this location',
    E801063: 'No PayPal account found. Confirm information and try again.',
    E801064:
      'PayPal account not enrolled. Visit paypal.com/moneygram to enroll.',
    E801065: 'PayPal service unavailable. Try again later.',
    E801066:
      'CUSTOMER IS NOT APPROVED FOR THIS PLAN. HAVE CUSTOMER CALL SAFELINK AT 1-855-693-6294.',
    E801067: 'INVALID RECEIVE CODE FOR THIS ACCOUNT',
    E801068: 'INVALID ACCOUNT NUMBER. MUST BE A VALID SAFELINK PHONE\nNUMBER',
    E801069: 'INCORRECT RECEIVE CODE. ENTER MONTHLY RECEIVE CODE 1198.',
    E801070: 'INCORRECT RECEIVE CODE. ENTER ENROLL RECEIVE CODE 1197.',
    E801071: 'INCORRECT AMOUNT. PLEASE PAY CORRECT AMOUNT.',
    E801072: 'PAYMENT ALREDY PROCESSED FOR ACCOUNT, CANNOT PROCESS AGAIN.',
    E801073: 'Unable to process payment.Contact OUC.',
    E801074: 'This PayPal account has exceeded its monthly receive limit.',
    E801075:
      "We can't complete your request for this PayPal account. Contact PayPal.",
    E801076: 'Unable to complete transaction. Duplicate tracking ID.',
    E801077: 'Payment cannot be made on a closed account. Call 866-SOLAVEI',
    E801078:
      'Cannot make a payment when $0\ndue. For balance - go to my.solavei.com',
    E801079: 'Name does not match account number',
    E801080:
      'Payment cannot exceed amount due. For balance - go to my.solavei.com',
    E801081:
      'Payment cannot be less than amount due. For balance - go to\nmy.solavei.com',
    E801082: 'Invalid account number. Please reenter CLABE number.',
    E801083: 'Express Payments not available for DT3',
    E801084: 'The following is required: idIssuerAuthorityCode',
    E801085: 'The following is required: occupationCode',
    E801086: 'The following is required: notificationPreferenceType',
    E801087: 'The following is required: VerifyStTpType',
    E801088: 'The following is required: VerifyType',
    E801089: 'The following is required: Last Name',
    E801090: 'GetUCPProfileHistoryByPartyId: No Party recrod found',
    E801091: 'GetUCPProfileHistoryByAdminSysKe y: No Party record found.',
    E801092: 'Not a valid input Country code',
    E801093: 'Not a valid input PlusNumber',
    E801094: 'Generic sys error -900',
    E801095: 'DB Failure - 901',
    E801096: 'MISSING_SEARCH_CRITERIA',
    E801097: 'Please select only one mobile number for notifications',
    E801098:
      'Amount invalid - valid amounts for Dominican Republic are: 5, 10, 20, 30.',
    E801099:
      'Amount invalid - valid amounts for Mexico are: 5, 10, 15, 20, 30, 50.',
    E801100: 'Amount is out of range.',
    E801101: 'Your Account Limit has been matched.',
    E801102: 'The request didnt pass validation process.',
    E801103: 'Mobile operator didnt respond.',
    E801104: 'Mobile operator returned error.',
    E801105: 'An internal occurred within the system.',
    E801106: 'Zip Code Mismatch',
    E801107: 'Unable to process payment. Please contact 800-333-8655.',
    E801108: 'Replenishment        amount        below minimum threshold.',
    E801109: 'Replenishment        amount        above maximum threshold.',
    E801110: 'Unable to accept payment. Invoice already paid in full.',
    E801111: 'Amount must equal invoice/violation amount.',
    E801112: 'Payment not sufficient to bring account balance to $0.00.',
    E801113:
      'You have redeemed your promo minutes. Start over and select PURE MINUTES RC 7997.',
    E801114:
      'Get $3.00 of free minutes for $0.01. Start over and select PURE MINS TRIAL 1 PENNY RC 9312.',
    E801115:
      'Unable to process this payment. Please contact your property manager.',
    E801116:
      'Invalid payment method for this property. Please contact your\nproperty manager.',
    E801117:
      'This account number is inactive, Please contact your community manager.',
    E801118: 'Payment amount must be equal to the outstanding balance.',
    E801119: 'Payment amount must be at least the outstanding balance.',
    E801120:
      'Paymt must be exact or a multiple of amt due. Call *611 for amount due.',
    E801121: 'Sender Phone Number Is Required',
    E801122:
      'Internal error. Ask customer to contact their account representative.',
    E801123: 'Valid account number, invalid last name.',
    E801124:
      'Cant accept payment. Ask customer to contact their account\nrepresentative.',
    E801125: 'Order Already Paid.',
    E801126:
      'Amount is invalid. Pre-payment\namount is restricted by property management.',
    E801127: 'Payment cannot be accepted at this time.',
    E801128:
      'Amount is insufficient. Payment in full is required by property management.',
    E801129:
      'Payment cannot be processed because the name does not match\nthe account number.',
    E801130: 'No PayPal account found. Confirm email address and try again.',
    E801131: 'No PayPal account found. Confirm country and try again.',
    E801132: 'Invalid amount.',
    E801133: 'Please call the customer service number on your statement.',
    E801134: 'Maximum load amount exceeded.',
    E801135:
      'Unable to load card. Please call the customer service number on your card.',
    E801136:
      'Please call the customer service number on your card with questions.',
    E801137: 'Invalid Amount.  Amount must be\n$25, $50 or $100.',
    E801138:
      "Can't pay closed account.  If active, try again with 10 digit phone #.",
    E801139: 'Amount Exceeded Card Balance, please confirm.',
    E801140:
      'Please contact 877.883.6688 customer service number on your card with questions',
    E801141: 'Biller does not accept payments at this time',
    E801142: 'Exceeds  maximum  payment  amount allowed',
    E801143: 'Biller Timeout Error',
    E801144: 'Payment amount less than minimum allowed.',
    E801145: 'Unable to process payment. Customer should call 877-754-4420.',
    E801146: 'Sender name, address and phone number must be provided.',
    E801147: 'Unable to accept payment for this biller.',
    E801148: 'Unable to accept payment for this biller.',
    E801149: 'Unable to accept payment for this biller.',
    E801150: 'Senders complete address and phone number is required.',
    E801151: 'Username wasnt supplied.',
    E801152: 'Password ID wasnt supplied.',
    E801153: 'Username and password didnt match.',
    E801154: 'Phone Number wasnt supplied.',
    E801155: 'Amount wasnt supplied.',
    E801156: 'Agent ID wasnt supplied.',
    E801157: 'Agent ID not available.',
    E801158: 'Phone Number format is invalid.',
    E801159:
      'The target phones credit has exceeded limit set by mobile operator.',
    E801160: 'Top-up cannot be applied to this phone number at this time.',
    E801161: 'Amount format is invalid.',
    E801162:
      'Amount invalid - valid amounts for Honduras are: 5, 10, 20, 30, 40, 50.',
    E801163: 'Pin Validation Failed, no Device Configured',
    E801164:
      'Transaction can not be picked up until the scheduled receive time.',
    E801165: 'Internal System Error.',
    E801166: 'Operation not configured in DB.',
    E801167: 'PCS Service Error.',
    E801168: 'RCS Service Error.',
    E801169: 'Internal System Error',
    E801170: 'Call to DLS service failed',
    E801171: 'Call to Agent Profile Service Failed',
    E801172: 'Call to Partner Credit Management service failed',
    E801173: 'Call to DCA service failed',
    E801174: 'Call to DCA service for disclosure failed',
    E801175: 'Call to DCA service for receipts failed',
    E801176: 'Call to DCA service for state regulator failed',
    E801177: 'Unable to process load.  Contact card issuer.',
    E801178: 'RTPS SERVICE CALL FAILURE.',
    E801179: 'RTS Service Call Failure.',
    E801180: 'BankIdService call failed',
    E801181: 'TIBCO ESB Service Error.',
    E801182: 'Call to webADM Failure.',
    E801183: 'Call to openOTP Failure.',
    E801184:
      'OpenOTPLogin and RegisterHardToken operations are\ninvoked directly in RTS.',
    E801185: 'LAYER7 Call Failure',
    E801186: 'ESB internal system exceptions',
    E801187: 'Failed to generate Receipts, Please retry',
    E801188: 'Call to EDW Failed',
    E801189: 'Call to RCDMS Service failure',
    E801190: 'Call to APPS Service failure',
    E801191: 'Call to RVS Service failure',
    E801192: 'Call to BLS Service Failure',
    E801193: 'Call to DCA Service Failure',
    E801194: 'Call to DLS Service Failure',
    E801195: 'Call to DRS Service Failure',
    E801196: 'Call to ASP Service Failure',
    E801197: 'Call to PCM Service Failure',
    E801198: 'Call to BILS Service Failure',
    E801199: 'Call to GCP Service Failure',
    E801200: 'Call to PCI Service Failure',
    E801201: 'Layer7 Schema Failure.',
    E801202: 'Internal System Error',
    E801203:
      'Internal system error while saving or retrieving personal ID image',
    E801204: 'Invalid Card',
    E801205: 'Biller Communication Error',
    E801206: 'Biller Timeout',
    E801207: 'Internal Error During Validation',
    E801208: 'Maximum Load Amount Exceeded.',
    E801209:
      'Unable to accept payment, Please call customer service on your card.',
    E801210: 'Invalid account.',
    E801211:
      'Multiple active agents for account. Please call 1-800-654-5920 for\nassistance',
    E801212:
      'The card number is no longer valid - you should have received new card packages to be sold.  Please call 1866- 998-7243 for assistance.',
    E801213: 'Description is too long to fit.',
    E801214:
      'Agent is not set up in inventory system.  Please call 1-866-998-7243 for assistance.',
    E801215:
      'This account is no longer active. Please call 1-866-998-7243 for\nassistance.',
    E801216:
      'Defined limit has been exceeded. Please call 1-866-998-7243 for assistance, or have the customer call 1-800-656-9841.',
    E801217: 'Description is too long to fit.',
    E801218: 'Internal System Error',
    E801219: 'Database failure',
    E801220: 'Can not send to MoneyGram error',
    E801221: 'Profile Registry Error',
    E801222: 'Message not implemented yet',
    E801223: 'Validation processing error',
    E801224: 'Message translation error',
    E801225: 'EJB related error',
    E801226: 'EJB create error',
    E801227: 'javax.naming.NamingException error',
    E801228: 'MoneyGram communication error',
    E801229: 'MoneyGram Timeout',
    E801230: 'Failure to send MQ message to destination',
    E801231: 'CIM System Failure',
    E801232: 'Malformed URL',
    E801233: 'AL Call Failure',
    E801234: 'This country has no defined base currency.',
    E801235: 'Call to Pricing Service failed',
    E801236: 'Call to Biller Search Service failed',
    E801237: 'Call to Bill Payment Service failed',
    E801238: 'Call to Transaction Control Service failed',
    E801239: 'Encryption error, please call Moneygram support team',
    E801240: 'Failed to call DRS API',
    E801241: 'Failed to call PCI Encryption service',
    E801242: 'Failed to call PCI Decryption service.',
    E801243: 'Call to Rewards service failed',
    E801244: 'Call to DVS service failed',
    E801245: 'Internal System Error.',
    E801246: 'Description is too long to fit.',
    E801247:
      'This card cannot be purchased because it has already been used. Try using a new temp card to process or call 1-866-998-7243.',
    E801248:
      'Inventory Status invalid. Please contact 1-866-998-7243 for\nassistance.',
    E801249: 'Description is too long to fit.',
    E801250:
      'This card has already been purchased. Please call 1-866-9987243 for assistance.',
    E801251:
      'Load amount would cause maximum balance of $2,500 to be exceeded.',
    E801252:
      'Daily number of loads has been exceeded. Please call 1-866-9987243 for assistance.',
    E801253:
      "Cardholder's maximum load amount has been exceeded. Please call 1-800- 656-9841 for assistance.",
    E801254:
      'This is not a participating card and is therefore non-loadable.  Please call 1- 866-998-7243 for assistance.',
    E801255: 'Description is too long to fit.',
    E801256:
      'Card has expired. Customer must contact 1-800-656-9841 to order a new card.',
    E801257:
      'Social Security Number is already registered in the system. If you require further assistance, please call 1-866-998-7243 for assistance.',
    E801258:
      'See printed receipt for instructions. Further assistance is required, please call 1-866-998-7243 for assistance.',
    E801259:
      'Our records indicate that your store is not authorized for card loads.  Please call 1-800-654-5920 for assistance.',
    E801260:
      'Our records indicate that your store is not authorized for card purchases.\nPlease call 1-800-654-5920 for assistance.',
    E801261:
      'The card service is restricted.  Please call 1-800-654-5920 for assistance.',
    E801262:
      'The card option is not enabled. Please call 1-800-654-5920 for assistance.',
    E801263:
      'No active agent for account. Please call 1-800-654-5920 for assistance',
    E801264:
      'SEND REVERSAL/CANCEL IS NOLONGER ALLOWED NO LONGER IN RF9 STATUS. PLEASE CONTACT CUSTOMER SUPPORT FOR FURTHER ASSISTANCE',
    E801265: 'REFUND NOT ALLOWED - BECAUSE OF THE TRANSACTION STATUS IN BPG.',
    E801266: 'TRANSACTION NOT FOUND IN DIRECTED SEND SYSTEM',
    E801267: 'INVALID RETURN FROM DIRECTED SEND SYSTEM',
    E801268:
      'THIS COUNTRY HAS NO DEFINED SEND CURRENCY. CANNOT CANCEL OR REFUND.',
    E801269:
      'SEND CURRENCY WAS CONVERTED. PLEASE CALL MONEYGRAM TO PROCESS THIS CANCEL/REFUND',
    E801270: 'TXN PENDING REFUND/TRANSACTION WAS PREVIOUSLY REFUNDED',
    E801271: 'REFUND WITHIN 30 MINUTES OF SEND, FEE SHOULD BE REFUNDED',
    E801272: 'TXN PENDING REFUND/TRANSACTION WAS PREVIOUSLY REFUNDED',
    E801273: 'Send currency selected is not valid for this country',
    E801274: 'CIM Server error',
    E801275:
      'An unexpected system error has occurred. Please call 1-800-6545920 for assistance.',
    E801276: 'Description is too long to fit.',
    E801277:
      'Transaction may only be paid in the currency designated by sender.\nRequested currency not available at this location.',
    E801278: 'Payment available only as refund to sender',
    E801279: 'The receive currency is not valid for this country',
    E801280:
      'TRANSACTION ONLY AVAILABLE FOR PICK-UP IN RECV COUNTRY DESIGNATED BY SENDER. PAYMENT ALSO AVAILABLE AS REFUND TO SENDER.',
    E801281: 'Indicative quotes are not allowed for this destination country.',
    E801282: 'Send currency does not match that of the reference number.',
    E801283:
      'Stageless formfree is not allowed when the transaction has a test question and answer that must be verified.',
    E801284: 'Cross currency refund not allowed',
    E801285: 'Transaction is not available for receive due to Country Delay',
    E801286: 'Transaction is not available for receive due to hold',
    E801287: 'Transaction not in Receive status',
    E801288: 'Transaction cannot be completed due to regulatory rules.',
    E801289:
      'The requested transaction amount exceeds the allowable daily, weekly, monthly or annual country send limit.',
    E801290: 'Agent velocity limit reached.  Please try again later.',
    E801291: 'RECEIVING AGENT CANNOT CROSS T/C CURRENCY',
    E801292:
      'PLEASE CALL THE MONEYGRAM CUSTOMER SERVICE CENTER TO VERIFY THIS TRANSACTION  1- 800866-8800',
    E801293: 'NOT AVAILABLE FOR RECEIVE',
    E801294: 'INVALID RECEIVE AMOUNT.',
    E801295: 'AMOUNT CAN ONLY BE RECEIVED 10 MINUTES AFTER THE SEND',
    E801296: 'TRANSFERS NOT ALLOWED BETWEEN THESE TWO COUNTRIES',
    E801297: 'RECEIVES FROM SPAIN NOT ALLOWED AT THIS LOCATION',
    E801298: 'NOT OK FOR AGENT TO RECEIVE',
    E801299: 'Transaction Still Processing. Please Retry',
    E801300: 'Time limit expired.  Please restart transaction',
    E801301: 'Agent unable to receive this transaction',
    E801302: 'Agent currency is incorrect',
    E801303: 'Sends to Cuba not allowed',
    E801304: 'Possible duplicate transaction',
    E801305: 'Request allowed for U.S. only',
    E801306: 'Error received from MoneyGram host',
    E801307: 'Country not participating with the MoneyGram network',
    E801308: 'Country is temporarily out of service',
    E801309: 'There are no agents in the destination country',
    E801310:
      'Please call MoneyGram customer service center to complete this transaction',
    E801311:
      'Please call MoneyGram customer service center to complete this transaction (code 45)',
    E801312:
      'Please call MoneyGram customer service center to complete this transaction',
    E801313:
      'UNABLE TO ACCEPT TRANSACTION - PLEASE TRY AGAIN IN A FEW MINUTES.',
    E801314:
      'Transaction must be refunded with the fee.  Call MoneyGram for further assistance.',
    E801315:
      'WE ARE UNABLE TO PROVIDE CARD LOAD SERVICE FROM THIS STATE TO GUATEMALA AT THIS TIME.',
    E801316:
      'Individual cardholder name and address must be entered for this card.',
    E801317: 'Wrong receive code',
    E801318: 'Invalid Send Reversal Reason for Reversal Type.',
    E801319: 'FX rate is not found for currency.',
    E801320: 'Redirect amount not equal to input receive amount.',
    E801321:
      'Due to conflicting government regulations, we are unable to provide service from the sending location to receiving location at this time.',
    E801322:
      'Due to conflicting government regulations, we are unable to provide service from this sending state to the receiving country at this time.',
    E801323:
      'Transaction cannot be picked up until 7:00 AM local time in the receive country.',
    E801324: 'Transaction not allowed - Over Credit Limit',
    E801325:
      'Transaction cannot be picked up at this time. 24 or 48 hour service selected.',
    E801326:
      'Transaction is a card load and cannot be reversed.  Please contact customer support for further assistance.',
    E801327: 'REVERSAL AMOUNT MUST EQUAL SEND AMOUNT',
    E801328: 'REVERSAL FEE MUST EQUAL SEND FEE',
    E801329:
      'SEND COUNTRY CURRENCY WAS CONVERTED . PLEASE CALL MONEYGRAM TO PROCESS THIS CANCEL/REFUND',
    E801330:
      'Transactions to other countries\nrestricted due to government regulations.',
    E801331: 'Sorry, this biller is currently not available at this location.',
    E801332: 'Invalid request - Agent must be a retail credit limit agent',
    E801333: 'Retail agent has exceeded the maximum number of transactions',
    E801334: 'MoneyGram server error',
    E801335: 'Empty response received from MoneyGram host',
    E801336: 'Invalid personal identification number',
    E801337: 'Please call MoneyGram customer service center',
    E801338: 'Transaction not available',
    E801339: 'PO Box not allowed. Please provide additional address details.',
    E801340: 'Invalid amount.',
    E801341:
      'Invalid transaction currency for retail\ncredit limit agent - must use base currency',
    E801342:
      'Phone number field cannot contain a string of repeating numeric characters (for example 8888888).',
    E801343: 'Transaction can only be received by the intended receive agent',
    E801344: 'The send system and reversal request system do not match',
    E801345: 'Invalid reason for amend',
    E801346: 'Receive country changed.',
    E801347:
      'Receive country does not match. Call MoneyGram customer service to complete transaction.',
    E801348: "Receive Agent ID and delivery option don't match.",
    E801349: 'Transaction available in destination state.',
    E801350: 'Invalid reference number for a given product.',
    E801351:
      'This must be $200 or less.  Please reenter the customer information.',
    E801352: 'Discount has expired.',
    E801353: 'Unable to price transaction',
    E801354: 'Biller not found',
    E801355: 'Biller data validation failed',
    E801356: 'Fee does not match pricing',
    E801357: 'Not enough letters before the wildcard',
    E801358: 'A minimum of 2 characters are required for search.',
    E801359: 'Fee is too high',
    E801360: 'Fee is too low',
    E801361: "Receive Agent ID and receiveCode don't match",
    E801362: 'Amount does not match pricing',
    E801363: 'Receive Agent ID not found',
    E801364: 'Possible Duplicate Transaction',
    E801365: 'PO Box Address not Allowed',
    E801366: 'Transaction cannot be cancelled',
    E801367: 'Transaction cannot be found',
    E801368: 'Invalid reference number or bad transaction status',
    E801369: 'Transaction has already been cancelled',
    E801370: 'Transaction is not in available for refund status',
    E801371: 'Refund already completed',
    E801372: 'Transaction not available for refund',
    E801373: 'Transaction previously received',
    E801374: 'Invalid card.',
    E801375: 'No agents found',
    E801376: 'No cities with agents found',
    E801377: 'Invalid area code and prefix',
    E801378: 'Tax ID # should be 9 digits',
    E801379: 'U.S. Social Security Number should be 9 digits',
    E801380: 'No Send Activity for Selected Date',
    E801381: 'No Receive Activity for Selected Date',
    E801382:
      'TRANSACTION CANNOT BE COMPLETED. PLEASE CALL 800- 5563819 AND SELECT OPTION 2 TO COMPLETE THIS TRANSACTION. WARNING: DO NOT ATTEMPT TO SPLIT THIS TRANSACTION',
    E801383: 'MoneyGram customer receive number not found',
    E801384: 'Too many records returned, please narrow search criteria',
    E801385: 'No records found, please widen search criteria',
    E801386: 'Wildcards only allowed at end of strings',
    E801387: 'The agent chosen cannot register profiles via MoneyGram',
    E801388: 'Invalid receive code',
    E801389: 'Invalid Agency ID',
    E801390: 'Invalid receiver registration number',
    E801391: 'Receiver registration is pending, transaction not allowed',
    E801392: 'Receiver registration is not active, transaction not allowed',
    E801393:
      'Receiver name entered does not match name associated with the receiver registration number',
    E801394:
      'Directed send transaction can only be received by the intended receive\nagent',
    E801395:
      'This country has no defined send currency. Cannont cancel or refund.',
    E801396:
      'Send country currency was converted. Please call MoneyGram to process this cancel/refund.',
    E801397: 'Transaction is an ExpressPayment and can not be reversed',
    E801398: 'Reversing agent is not the same as send agent',
    E801399: 'Transaction not in Send status',
    E801400: 'Reversal amount and fee must equal send amount and fee',
    E801401: 'Invalid Transaction.',
    E801402: 'Amount must be greater than 0',
    E801403: 'Amount must not exceed country receive limit',
    E801404: 'Amount must not exceed sending limit',
    E801405: 'Invalid account number',
    E801406: 'Customer is not found',
    E801407: 'Sender address fields are not allowed',
    E801408: 'Frequent customer card number is not allowed',
    E801409: 'Sender third party is not allowed',
    E801410: 'Sender legal ID information is not allowed',
    E801411: 'Sender photo ID information is not allowed',
    E801412: 'Service offering is not allowed',
    E801413: 'Receiver agent ID is not allowed',
    E801414: 'senderPhotoIdExpDate field not allowed.',
    E801415: 'senderPhotoIdIssueDate field not allowed.',
    E801416: 'senderPhotoIdStored field not allowed.',
    E801417: 'senderLegalIdExpDate field not allowed.',
    E801418: 'senderLegalIdIssueDate field not allowed.',
    E801419: 'senderLegalIdIssueCountry field not allowed.',
    E801420: 'senderLegalIdStored field not allowed.',
    E801421: 'senderPassportNumber field not allowed.',
    E801422: 'senderPassportExpDate field not allowed.',
    E801423: 'senderPassportStored field not allowed.',
    E801424: 'senderNationalityCountry field not allowed.',
    E801425: 'senderNationalityAtBirthCountry field not allowed.',
    E801426: 'additionalDocumentationNeeded field not allowed.',
    E801427: 'purposeOfTransaction field not allowed.',
    E801428: 'relationToReceiver field not allowed.',
    E801429: 'senderEmailAddress field not allowed.',
    E801430: 'senderMobilePhone field not allowed.',
    E801431: 'marketingOptIn field not allowed.',
    E801432: 'receiverCountry field not allowed.',
    E801433: 'thirdPartyPhotoIdType field not allowed.',
    E801434: 'thirdPartyPhotoIdNumber field not allowed.',
    E801435: 'thirdPartyPhotoIdExpDate field not allowed.',
    E801436: 'thirdPartyPhotoIdIssueDate field not allowed.',
    E801437: 'thirdPartyPhotoIdIssueCountry    field not allowed.',
    E801438: 'thirdPartyPhotoIdStored field not allowed.',
    E801439: 'thirdPartyLegalIdExpDate field not allowed.',
    E801440: 'thirdPartyLegalIdIssueDate field not allowed.',
    E801441: 'thirdPartyLegalIdIssueCountry      field not allowed.',
    E801442: 'thirdPartyLegalIdStored field not allowed.',
    E801443: 'receiverPhotoIdExpDate field not allowed.',
    E801444: 'receiverPhotoIdIssueDate field not allowed.',
    E801445: 'receiverPhotoIdStored field not allowed.',
    E801446: 'receiverLegalIdExpDate field not allowed.',
    E801447: 'receiverLegalIdIssueDate field not allowed.',
    E801448: 'receiverLegalIdIssueCountry  field  not allowed.',
    E801449: 'receiverLegalIdStored field not allowed.',
    E801450: 'receiverPassportNumber field not allowed.',
    E801451: 'receiverPassportExpDate field not allowed.',
    E801452: 'receiverPassportStored field not allowed.',
    E801453: 'receiverNationalityCountry field not allowed.',
    E801454: 'receiverNationalityAtBirthCountry field not allowed.',
    E801455: 'relationToSender field not allowed.',
    E801456: 'receiverEmailAddress field not allowed.',
    E801457: 'receiverMobilePhone field not allowed.',
    E801458: 'Cuba Country Code Prohibited',
    E801459: '0',
    E801460: 'Limit/edit Rule failure',
    E801461: 'Max amount exceeded',
    E801462: 'Daily limit exceeded',
    E801463: 'Invalid state for given country',
    E801464: 'Outside of store business hours',
    E801465: 'Invalid country code',
    E801466: 'Product not available',
    E801467: 'Fee not available',
    E801468: 'Wrong MoneyGram type',
    E801469: 'Wrong API version',
    E801470: 'Time limit expired.  Please restart transaction',
    E801471: 'Invalid currency code',
    E801472: 'THIS TRANSACTION CANNOT BE RECEIVED AT THIS LOCATION.',
    E801473: 'Message US only',
    E801474: 'Invalid receive country',
    E801475: 'Delivery option not allowed for receive country',
    E801476: 'Customer is not found (deprecated)',
    E801477: 'Invalid time zone name',
    E801478:
      'Plus Name Does Not Match Sender Name.  Customer Call MoneyGram for Correction.',
    E801479:
      'The MoneyGram Plus number does not exist, please re-enter the number or contact MoneyGram for assistance.',
    E801480:
      'Plus Name Does Not Match Sender Name.  Customer Call MoneyGram for Correction.',
    E801481: 'Invalid Check Type',
    E801482: 'Field does not meet required length',
    E801483: 'Field contains too many characters.',
    E801484: 'Field does not meet minimum required value',
    E801485: 'Field exceeds maximum required value',
    E801486: 'Field exceeds maximum required scale',
    E801487: 'Hidden fields do not match',
    E801488: 'Field does not match regular expression',
    E801489: 'Field is required',
    E801490: 'Data type is required on field',
    E801491: 'Field is unknown',
    E801492: 'Field is not a known enumerated value',
    E801493: 'Delivery option is not valid',
    E801494: 'Delivery option not allowed for receive country',
    E801495: 'Field entry not allowed for read only field',
    E801496: 'Invalid registration status transition',
    E801497: 'Creator and Receiver persons may not be deleted.',
    E801498:
      'First and last names must both be\nempty to delete customer profile person',
    E801499: 'Cannot delete registration creator',
    E801500: 'Check digit is not correct',
    E801501: 'ID invalid for product',
    E801502: 'Reference number required for nofee card load',
    E801503:
      'Cannot receive transaction with current POS version.  Call MoneyGram Technical Support to upgrade to latest version.',
    E801504:
      'Amount exceeds the maximum amount for the product type of a Bill Payment',
    E801505: 'Invalid product type',
    E801506: 'ExpressPayments are not allowed for agent',
    E801507: 'Prepaid Services are not allowed for agent',
    E801508: 'Utility Bill Payments are not allowed for agent',
    E801509: 'No Products are allowed for agent',
    E801510: 'Delivery option is not an allowed field for bill payments',
    E801511: 'Delivery option not allowed for the sending country',
    E801512: "Account numbers don't match",
    E801513:
      'Combination of delivery option, receive country, and receive currency is not valid',
    E801514:
      'Agent does not have permission to perform send with given delivery option.',
    E801515: 'INVALID DATA',
    E801516: 'Send amount must be greater than zero.',
    E801517:
      'Transaction cannot be received at this time:  Have customer contact MoneyGram.',
    E801518:
      'Remove search criteria - All transactions for this location will be\nreturned.',
    E801519: 'Last  name  must  be  included  when searching by name.',
    E801520: 'Multiple search criteria not allowed.',
    E801521: 'Select search criteria.',
    E801522: 'DCC Card Range Match Failure.',
    E801523: 'Max rows to return must be less than 100.',
    E801524: 'Transaction type is invalid.',
    E801525: 'Invalid criteria for transaction type.',
    E801526: 'OPTIONAL FIELDS MISSING.',
    E801527: 'Product not allowed.',
    E801528:
      "The name can only contain letters (A- Z), hyphens (-), apostrophes (') and slashes (/).",
    E801529: 'The name cannot contain a number.',
    E801530:
      'Birth date must be valid using local date format - please correct and reenter.',
    E801531:
      'Birth date cannot be equal to or greater than the current date - please correct and reenter.',
    E801532: 'Invalid zip code - please correct and reenter.',
    E801533:
      'Invalid zip code, need all digits and minimum 5 digits in length for United States - please correct and reenter.',
    E801534:
      'Invalid zip code, minimum length for Canada is 6 characters - please correct and reenter.',
    E801535:
      'Invalid zip code, minimum length is 3 characters - please correct and reenter.',
    E801536:
      'Invalid ID, all spaces and special characters, except for a hyphen, not allowed - please correct and reenter.',
    E801537:
      'Invalid ID, minimum length is 4 characters - please correct and reenter.',
    E801538: 'Field is required.',
    E801539:
      'Only letter, numbers and certain special characters (#./\'-,()") are permitted in the address.',
    E801540:
      'Invalid phone number must be all digits and minimum 5 digits in length - please correct and reenter.',
    E801541:
      'Invalid phone number, special characters are not allowed - please correct and reenter.',
    E801542:
      'Invalid address - must enter customer\'s permanent "residential" address - please correct and reenter.',
    E801543:
      "Invalid phone number - must enter customer's phone number - please correct and reenter.",
    E801544:
      'Send transaction cannot exceed receive limit of US $499.99 in Arizona.',
    E801545: 'Send currency is required.',
    E801546:
      'Bill Payments must be made within the same country.  Cross border payments are not allowed.',
    E801547: 'Invalid PIN.',
    E801548: 'Too many Promo Codes entered in request.',
    E801549: 'Invalid Payout type',
    E801550: 'Payout type not allowed',
    E801551: 'The Card currency does not match transaction currency.',
    E801552: 'Card load must be for full receive amount.',
    E801553: 'This card not eligible for payout type.',
    E801554: 'Biller does not support card load at this time.',
    E801555:
      'Combination of delivery option, country, currency, and receive agent\nid is not valid.',
    E801556: 'Operation not allowed for taken over agent.',
    E801557: 'Operation not allowed for MAA agent.',
    E801558: 'Invalid taken over agent id.',
    E801559: 'Take over not allowed for super or sub agents.',
    E801560: 'Security failure',
    E801561: 'Security failure',
    E801562: 'Security failure',
    E801563: 'Unit has been deauthorized',
    E801564: 'Security check failed, POS deauthorized.',
    E801565: 'Must do check in or initial setup',
    E801566: 'Transaction not allowed',
    E801567: 'Security failure',
    E801568: 'Tandem Deauth',
    E801569: 'Tandem Communication Failure',
    E801570: 'SuperAgent Deauth',
    E801571: 'SuperAgent Send Limit Exceeded',
    E801572: 'Agent Takeover Not Allowed',
    E801573: 'Location Profile has been Deauthorized',
    E801574: 'User ID not allowed',
    E801575: 'User ID required',
    E801576: 'Requesting server not authorized',
    E801577: 'Must use userName for security',
    E801578:
      'Client Side Certificate error - Call MoneyGram to check Profile setup',
    E801579: 'Unit has been deactivated.',
    E801580: 'Software UpGrade Pending',
    E801581: 'Security failure.',
    E801582: 'Invalid field for version.',
    E801583:
      'Promotional Code not valid. Please confirm the promotion details.',
    E801584: 'Promo code is not allowed for agent.',
    E801585: 'Send Currency not allowed for product type receive.',
    E801586:
      'Cannot perform transaction with current POS version. Please upgrade to latest version',
    E801587:
      'Unable to process for amount greater than 9099.99 USD, Please transfer to Escalation skill',
    E801588:
      'Transaction Not allowed, agent is closed. Call Moneygram for support',
    E801589:
      'Transaction Not allowed, agent is not configured to do this transaction. Call Moneygram for support.',
    E801590: 'Transaction not allowed, agent not allowed to do send reversal',
    E801591:
      'Transaction not allowed, agent not allowed to do receive reversal',
    E801592: 'Transaction Not Allowed',
    E801593: 'Transaction Not Allowed',
    E801594:
      'The location you have selected is not available. Please select a different location or contact Customer Service to complete the transaction',
    E801595: 'Field is invalid.',
    E801596: 'Field contains too few characters.',
    E801597: 'Field contains an invalid entry.',
    E801598:
      'Combination of unit profile ID, agent ID, and location code is not valid',
    E801599: 'Invalid Consumer Profile ID Type',
    E801600: 'Agent is not authorized for Money Order Bank Verification',
    E801601:
      'Agent is not authorized for Money Order verification with confirmation',
    E801602: 'Agent is not authorized for Money Order status inquiry',
    E801603: 'GetInitialSetup/ProfileSetup Failure',
    E801604: 'Error getting POS data',
    E801605: 'Profile setup is Incomplete',
    E801606: 'Initial Setup Password Failure',
    E801607: 'Invalid POS',
    E801608: 'Invalid POS Type',
    E801609: 'Security failure',
    E801610: 'Invalid Device ID',
    E801611: 'Device Already in Service',
    E801612: 'Initial Setup Already in Progress',
    E801613: 'Device Out Of Service',
    E801614: 'Unit Setup Error',
    E801615: 'Bad Agent Currency',
    E801616: 'Bad Agent Country',
    E801617: 'Security failure',
    E801618:
      'No registration fields found for agent that are required or optional',
    E801619: 'Transaction already in progress.',
    E801620: "Could not find DMA for agent's zip code",
    E801621: 'Transaction timed out. Please begin transaction again.',
    E801622: 'Data invalid or not found',
    E801623: 'Voice Transactions not authorized for this Agent',
    E801624: 'Fee or rate has changed since quote was issued',
    E801625: 'Invalid Check Number',
    E801626: 'Invalid reference number',
    E801627: 'Send reversal/cancel must be requested same day',
    E801628:
      'Send reversal/cancel is only allowed for standard MoneyGram delivery options',
    E801629:
      'TRANSACTION ON HOLD: A copy of\nthe receiver ID is required to complete the transaction. Either the receiver or the agent may upload a copy to MoneyGram at https://id.moneygram.com',
    E801630:
      'TRANSACTION ON HOLD: A copy of\nthe receiver ID AND proof of address are required. The proof of address must be a separate document from the ID. The receiver or the agent may upload the documents at https://id.moneygram.com',
    E801631:
      'NOTICE: A copy of the receiver ID is required to complete the transaction. If receiver has not provided a copy of their ID to MoneyGram before, they will need\nto upload one at https://id.moneygram.com',
    E801632:
      'TRANSACTION ON HOLD: Contact\nMoneyGram to provide additional information before funds can be available to your receiver.',
    E801633:
      'TRANSACTION ON HOLD: Have\nSender contact MoneyGram to provide additional information before funds can be available to the receiver.',
    E801634:
      'Cannot process this transaction. Receiver has met / exceeded money transfer limits.',
    E801635:
      'The transaction is on hold for Account deposit aggregation screening.',
    E801636: 'Receiver Mobile Number',
    E801637: 'Receiver Mobile Number Country Code',
    E801638: 'Account numbers do not match. Please re-enter account number.',
    E801639: 'Re-enter Account/Wallet',
    E801640: 'Re-enter Receiver Account Number',
    E801641:
      'Please have the Receiver contact their Financial Institution to verify the deposit.',
    E801642:
      'This is not an A/C error code but Axiom/Walmart may call in with this\ncode',
    E801643:
      'TRANSACTION ON HOLD: A copy of\nthe sender ID is required to complete the transaction. Either the sender or the agent may upload a\ncopy to MoneyGram at https://id.moneygram.com',
    E801644:
      'TRANSACTION ON HOLD: A copy of\nthe sender ID AND proof of address are required. Proof of address must be a separate document from the ID. Either the sender or agent may upload the documents to MoneyGram at https://id.moneygram.com',
    E801645:
      'TRANSACTION ON HOLD: Copies of\nboth the sender AND receiver IDs are required. Either the sender or agent may upload the sender document to MoneyGram at https://id.moneygram.com. Have the sender contact the receiver to do the same.',
    E801646:
      'TRANSACTION ON HOLD: A copy of\nthe sender ID and proof of address, AND receiver ID are required. Proof of address must be a separate document from the ID. The sender, receiver or agent may upload the\ndocuments at https://id.moneygram.com',
    E801647:
      'TRANSACTION ON HOLD: A copy of\nthe sender ID, receiver ID and proof  of address are required. Proof of address must be a separate document from the ID. The sender, receiver or agent may upload the\ndocuments at https://id.moneygram.com',
    E801648:
      'TRANSACTION ON HOLD: A copy of\nthe sender and receiver ID and proof of address are required. The proof of address must be a separate document from the ID. The sender, receiver or agent may upload the documents at https://id.moneygram.com',
    E801649:
      'NOTICE: A copy of the receiver ID is required to complete the transaction. If receiver has not provided a copy of their ID to MoneyGram before, they will need\nto upload one at https://id.moneygram.com',
    E801650:
      'NOTICE: A copy of the receiver ID  AND proof of address is required. If receiver has not provided copies to MoneyGram before, they need to upload them at https://id.moneygram.com. Proof of address must be a separate document from the ID.',
    E801651:
      'Unfortunately, this transaction has been declined as the receiver has not provided a valid copy of their ID to MoneyGram. The funds are available for refund to the sender.',
    E801652:
      'Bank does not supported Express service, please use the Standard\nservice',
    E801653: 'Invalid Case Identifier. Please contact your SDU',
    E801654: 'Unable to accept payment. Max trx per month exceeded.',
    E801655: 'Invalid amount.  Amount must be\n${0}.',
    E801656: 'Unable to accept payment. Daily transaction limit exceeded.',
    E801657:
      'CANNOT ADD A PAYGO PLAN WHILE ON UNLIM SVC.TRY A\nSAFELINK UNLIMITED PLAN.',
    E801658:
      'Minimum transactional amount from Walmart agent location is $80.00 and Maximum transactional amount is\n$999.99.',
    E801659:
      'Minimum transactional amount from other agent location is $40.00 and Maximum transactional amount is\n$999.99.',
    E801660: 'Invalid Account. First Name does not match account details.',
    E801661: 'Invalid Account. Last Name does not match account details.',
    E801662: 'Account status is invalid for payment.',
    E801663:
      'Invalid amount.You must pay an exact amount (valid amounts are: $10.00,\n$20.00, $30.00)',
    E801664: 'Please pay exact amount due of {0} USD.',
    E801665: 'Invalid amount.  Send amount must be between {0} and {1}.',
    E801666: 'Invalid amount.  Send amount must be {0}.',
    E801667: 'Invalid amount.  Send amount must be either {0} or {1}',
    E801668: 'Invalid amount.  Send amount must be either {0}, {1} or {2}.',
    E801669:
      'Account is not accepting payments currently. Contact management company.',
    E801670:
      'Invalid Account Number. Ask customer to log into ClickPay.com for account number.',
    E801671: 'Zipcode entered is incorrect. Ask customer to enter zipcode {0}',
    E801672:
      'Limit exceeded for sent amount. Amount paid must be less than {0}.',
    E801673: 'The bank chosen is not currently supported.',
    E801674:
      'Account inactive or not eligible. Please call enTouch Customer Svc 1866-488-8719.',
    E801675:
      'Security validation error.  Please call enTouch Customer Svc 1-866- 4888719.',
    E801676:
      'No product match found.  Please call enTouch Customer Svc 1-866488- 8719.',
    E801677:
      'Send to this account not allowed,recipient bank will reject\ntransaction',
    E801678: 'BLOCK transaction not Allowed, Active HOLD alert is exist',
    E801679:
      'Unfortunately, this transaction has been declined by MoneyGram. The funds are available for refund to the sender.',
    E801680: 'Netspend   daily   maximum   load   has been exceeded.',
    E801681:
      'Invalid account number for this delivery option. Accounts must start\nwith 011.',
    E801682: 'Number of loads for a 24-hour period has been exceeded.',
    E801683: 'Netspend system error.',
    E801684: 'Maximum load allowed is {0}',
    E801685: "Sender's account number is invalid, please change and try again.",
    E801686:
      "Receiver's account number is invalid, please change and try again.",
    E801687: 'Invalid account number.',
    E801688: 'Invalid transaction amount. Please contact biller.',
    E801689: 'Unable to accept payment for this biller.',
    E801690: 'Unable to process transaction to this biller at this time.',
    E801691:
      'Payment cannot be processed at this time. Report error to your MG Rep.',
    E801692: 'Should not see this since it is a static value.',
    E801693: 'Unable to accept payment. Please contact biller.',
    E801694: 'Invalid Account - Please Contact TFS at 888-729-2413',
    E801695: 'The account information provided is incorrect. Please try again.',
    E801696: 'Maximum balance of ${0} exceeded. Cardholder can only load ${1}.',
    E801697: 'Transaction does not minimum load amount of ${0}.',
    E801698: 'Maximum load allowed is ${0}.',
    E801699: 'Number of loads for a 24-hour period has been exceeded.',
    E801700: 'Maximum 24-hour load amount of\n${0} exceeded.',
    E801701: 'Maximum  monthly  load  amount  of\n${0} exceeded.',
    E801702:
      'Unable to accept payment. Contact customer service number on your statement.',
    E801703:
      'Receiver Address entry not supported, please change and try\nagain.',
    E801704: 'MoneyGram cannot process this transaction - try again later.',
    E801705:
      'Maximum daily deposit limit for the given Sender has been reached.',
    E801706:
      'Maximum daily deposit limit for the given Receiver has been reached.',
    E801707:
      'Chosen bank is currently outside of operating hours. Please use the Standard service.',
    E801708:
      'MoneyGram cannot process this\ntransaction. Please use the Standard service.',
    E801709: "The receiver name does not match the bank account holder's name.",
    E801710:
      "Receiver's Bank Account does not accept PLN currency. Cannot Process.",
    E801711: 'Transaction amount not supported. Please change and try again.',
    E801712: 'Title entry not supported, please change and try again.',
    E801713: 'Receiver Name entry not supported, please change and try again.',
    E801714: 'The account number provided cannot accept remittance deposits.',
    E801715: 'The account information provided is invalid.',
    E801716: 'Invalid Amount: Cash load must match amount input in App',
    E801717: 'Invalid customer data entered. Please re-enter',
    E801718: 'The EcoNet system is unavailable. Please try again.',
    E801719: 'Invalid transaction amount. Please re- enter.',
    E801720: 'Mobile number not active. Please contact provider.',
    E801721: 'Account information missing. Please re-enter.',
    E801722: 'The account number provided cannot accept deposits.',
    E801723: 'The account number provided is not in the network.',
    E801724:
      'Not Eligible for Data Card Purchase. MAX Amount of cards on Reserve Reached.',
    E801725:
      'Transaction Failed. Payment for this customer cannot exceed $1.00.',
    E801726:
      'Transaction Failed. Payment for this customer cannot exceed $2.00.',
    E801727:
      'Transaction Failed. Payment for this customer cannot exceed $3.00.',
    E801728:
      'Transaction Failed. Payment for this customer cannot exceed $4.00.',
    E801729:
      'Transaction Failed. Payment for this customer cannot exceed $5.00.',
    E801730:
      'Transaction Failed. Payment for this customer cannot exceed $6.00.',
    E801731:
      'Transaction Failed. Payment for this customer cannot exceed $8.00',
    E801732:
      'Transaction Failed. Payment for this customer cannot exceed $9.00.',
    E801733:
      'Transaction Failed. Payment for this customer cannot exceed $10.00',
    E801734:
      'Transaction Failed. Payment for this customer cannot exceed $11.00.',
    E801735:
      'Transaction Failed. Payment for this customer cannot exceed $12.00.',
    E801736: 'This account is inactive and cannot accept remittance deposits',
    E801737:
      'Account number is invalid, reconfirm account number and bank name',
    E801738: 'Account name does not match account number. Reconfirm both items',
    E801739: 'Invalid transaction. Please try again.',
    E801740: 'Transaction not successful. Please try again.',
    E801741: 'Unable to process transaction',
    E801742:
      'Unable to accept payment. Card single transaction limit exceeded.',
    E801743: 'Unable to accept payment.  Max trx per month exceeded.',
    E801744: 'Unable to accept payment. 15 day load limit exceeded',
    E801745: 'Load amount is below card program minimum',
    E801746: 'Load amount is above card program maximum.',
    E801747:
      'Transaction Failed. Payment for this customer cannot exceed $7.00.',
    E801748:
      'Transaction Failed. Payment for this customer cannot exceed $8.75.',
    E801749:
      'Transaction Failed. Payment for this customer cannot exceed $10.50.',
    E801750:
      'Transaction Failed. Payment for this customer cannot exceed $12.25.',
    E801751:
      'Transaction Failed. Payment for this customer cannot exceed $14.00.',
    E801752:
      'Transaction Failed. Payment for this customer cannot exceed $15.75.',
    E801753:
      'Transaction Failed. Payment for this customer cannot exceed $17.50.',
    E801754:
      'Transaction Failed. Payment for this customer cannot exceed $19.25.',
    E801755:
      'Transaction Failed. Payment for this customer cannot exceed $21.00.',
    E801756: 'Account Blocked Contact Property Manager',
    E801757:
      "Can't pay closed account. Please validate the account number and try\nagain",
    E801758: 'Payment     amount     exceeded     the maximum allowed',
    E801759: 'Invalid Credentials',
    E801760: 'Error 57 Reconfirm accuracy of identified names and Chinese ID',
    E801761: 'Error 14 Please confirm bank name and card number',
    E801762: 'Error 62 please confirm card number and expiry date',
    E801763:
      'Error 61 Transaction cancelled due to sender or transaction over limit',
    E801764:
      'Error 13 Transaction cancelled receiver exceeds annual remittance limit',
    E801765: 'Error 5 Please reconfirm Chinese name translation and Chinese ID',
    E801766:
      'Error 40 the selected card cannot receive remittances via the this service',
    E801767: 'Invalid input parameter',
    E801768: 'The account number provided is invalid.',
    E801769: 'The account number provided cannot accept remittance deposits.',
    E801770: 'The account number provided cannot accept remittance deposits.',
    E801771: 'The account number provided cannot accept remittance deposits.',
    E801772:
      'Maximum daily deposit limit has been exceeded - try again tomorrow.',
    E801773:
      'Maximum monthly deposit limit has been exceeded - try again next month.',
    E801774: 'The account number provided is not eligible for deposit.',
    E801775: 'MoneyGram cannot process this transaction - try again tomorrow.',
    E801776:
      'The receiver name does not match the accountholder name at the bank.',
    E801777:
      'Maximum transaction amount is KES 70,000.  Please reduce send amount',
    E801778:
      'There are missing required fields. Pls re-enter and try trxn again',
    E801779:
      'Pls contact Call Centre to provide additional information on transaction',
    E801780: 'Transaction cannot be performed. Please contact Call Centre',
    E801781: 'Wallet has reached maximum balance.  It cannot accept more funds',
    E801782: 'Maximum send limit reached. Please try again later',
    E801783:
      'Wallet received too many trxns.  It cannot accept more trxns this month',
    E801784: 'Transaction is cancelled.  Please try again',
    E801785:
      'Receiver failed to register for a wallet within 21 days. Trxn rejected',
    E801786:
      'Wallet received too much money.  It cant accept more funds this month',
    E801787: 'Unable to accept payment. Monthly load limit exceeded.',
    E801788: 'Unable to accept payment. Daily load limit exceeded.',
    E801789:
      'Unable to accept payment. Call\nnumber on back of card with questions.',
    E801790: 'Authentication error.',
    E801791:
      'Another transaction on this PIN still processing. Retry at a later time.',
    E801792:
      'Invalid     phone     number     (account number).  Please re-enter.',
    E801793: 'Request has already been submitted and is pending.',
    E801794:
      'Unanticipated error occurred. Contact your Dollar Phone contact\nperson.',
    E801795: 'Property does not accept payments using this receive code.',
    E801796:
      'Property   is   not   currently   accepting payments using this receive code.',
    E801797: 'Property no longer accepts payments using this receive code.',
    E801798: 'Account number is invalid for this receive code.',
    E801799:
      'Unable to process payment. Contact your property management office.',
    E801800: 'Property is not accepting payments again until {0}.',
    E801801: 'Payment amount must be between\n{0}',
    E801802: 'Exceeds the {0} payments allowed in 7 day period.',
    E801803: 'Must pay full amount due which is\n${0}.',
    E801804:
      'Payment only allowed if there is a balance due. Current balance is $0.',
    E801805: 'Payment only allowed if there is a balance due.',
    E801806: 'Internal Error during Load.',
    E801807: 'Email is Blocked',
    E801808: 'Invalid state',
    E801809: 'Invalid city',
    E801810: 'Invalid country',
    E801811: 'System error.Unable to process payment.',
    E801812:
      'Account has incomplete KYC data, receiver to visit fb.com/gcashcare to complete the KYC data and enable remittance transfers',
    E801813: 'Receive Currency allowed is PHP only',
    E801814: 'Daily account limit of the receiver has been reached',
    E801815:
      'Receiver account is not active. Receiver to visit fb.com/gcashcare to complete registration',
    E801816: 'Please have customer call 1-800- 433-8259',
    E801817: 'Unable to process payment at this time.Try again later.',
    E801818: 'Must pay either full amount due wh ich is {0}',
    E801819: 'Amount must be between {0} and\n{1}.',
    E801820:
      "Account number must be customer's telephone # or 10-digit account #.",
    E801821: 'Systems are currently unavailable.',
    E801822:
      'Account is not eligible for a MoneyGram payment. Please contact merchant.',
    E801823: 'Receive Code is not valid.',
    E801824: 'Invalid Receive Agent Id',
    E801825: 'Invalid Receive Code',
    E801826: 'Amount more than Max Amt allowed per transaction',
    E801827: 'Account Not Active',
    E801828: 'Account Not Approved',
    E801829: 'Rejected',
    E801830: 'Account Expired',
    E801831: 'Max Amt Load  per day exceeded',
    E801832: 'Max Number of Load  a day exceeded',
    E801833: 'Error Occurred',
    E801834: 'Account Not Found',
    E801835: 'Max payment is ${0}',
    E801836: 'Min payment is ${0}',
    E801837: 'Incorrect characters used',
    E801838: 'The current date must be entered',
    E801839: 'The IFSC supplied is not valid',
    E801840: 'General Error',
    E801841: 'Failed to establish a backside connection',
    E801842: 'Failed to establish a backside connection',
    E810612:
      'Promotion Code not found. Please review code and reenter if necessary.',
    I000000: 'Successful operation',
    E099997: 'Wrong device OS type',
    E200994: 'Mandatory Headers Value Error.',
    E200999: 'General Error.',
    E201000: 'Backend Certificate Validation Failed',
    E201001: 'MG General Error',
    E201002: 'Bad Returned Token From Backend',
    E201003: 'CMS General Error',
    E201004: 'Authorization VPAN Error',
    E201005:
      'Failed to establish a backside connection / Dynamic backend host not specified',
    E201006: 'Failed to sign the message',
    E201007: 'Failed to verify message signature',
    E201008: 'Source Verification Failed',
    E201009: 'PGW Failed',
    E700013: 'Client Authentication Failed',
    E700018: 'Device removed due to number of OTP exceeds ',
    E700019: 'Application In Wrong State',
    E700020: 'Existing Failed App Please check with Operation Team',
    E700021: 'Your Application Under Process Check Again Later',
    E700022:
      'Commercial Registration is not Active or Owner ID is not Valid..Kindly check',
    E700023: 'Owner ID is Expired',
    E700024: 'Commercial Registration is not valid for This User',
    E700025: 'OAuth Token Generation Failed, Scope is not allowed',
    E700026: 'IDAM Bulk User Update Failed',
    E430069: 'Invalid POI Type',
    E430070: 'Merchant Not Active',
    E430071: 'Merchant Not Admin',
    E430072: 'User party no matching wallet party',
    E430073: 'User terminal not matching terminal',
    E430074: 'Money request not found',
    E430075: 'User not found',
    E430076: 'Transaction Request Type Id not Found',
    E430077: 'Transaction Group Id Not Found',
    E430078: 'Result Not Found',
    E430079: 'Channel App not Found',
    E430080: 'Device Already Registered',
    E430081: 'Terminal Id Not Provided',
    E430082: 'Mobile Not Provided',
    E430083: 'Receiver is not consumer',
    E430084: 'Invalid Money Request Action',
    E430085: 'Expired Money Request',
    E430086: 'Request Status Not Valid for the requested action',
    E430087: 'Target Mobile is linked to active wallet',
    E430088:
      'Credit amount is not valid exceeding max balance allowed for wallet',
    E430089: 'Wallet Conusmer Not equal consumer sent in API Request',
    E430090: 'Wallet already has VIBAN',
    E430091: 'Mobile Contacts Not Found',
    E430092: 'Exceed number of devices per user',
    E430094: 'reset password is not allowed',
    E430095: 'missing validation fields',
    E430097: 'card not found',
    E430098: 'card not active',
    E430099: 'parent Transaction not found',
    E430100: 'party not assigned mobile',
    E430101: 'Exceed Upper Group Outgoing Limit',
    E430103: 'Exceed Upper Group Incoming Limit',
    E430104: 'card not matching parent transaction',
    E430105: 'Exceed Number Of Cards',
    E430107: 'block Not Found',
    E430108: 'request input data is not aligned with already stored data',
    E430109: 'block already relased',
    E430110: 'Invalid refunded amount',
    E430111: 'Invalid Transaction Type',
    E430112: 'Invalid External Transaction Status',
    E430113: 'Invalid Transaction Request Reason',
    E430114: 'lock Transaction already relased',
    E430115: 'Merchant Terminal Mismatch',
    E430116: 'Transaction Not Found',
    E430117: 'Missing Device Token',
    E430118: 'Commercial Registration Not Found',
    E430119: 'Unified Number Not Found',
    E430120: 'Invalid OTP Purpose',
    E430121: 'Shift Not Found',
    E430122: '',
  },
};
