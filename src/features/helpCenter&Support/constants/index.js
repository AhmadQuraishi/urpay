import remoteConfig from 'urpay/utils/remoteConfig';

export const HELP_CENTER_ROUTES = {
  HELP_CENTER_DASHBOARD: 'HELP_CENTER_DASHBOARD',
  FAQs: 'FAQs',
  CATEGORY_SELECTION: 'CATEGORY_SELECTION',
  NOTE: 'NOTE',
  DESCRIBE: 'DESCRIBE',
  supportTickets: 'supportTickets',
  ticketDetails: 'ticketDetails',
  contactUs: 'contactUs',
  reopenTicekt: 'reopenTicekt',
  recommendationCenter: 'recommendationCenter',
  createTicket: 'createTicket',
  ticketWallet: 'ticketWallet',
  ticketCard: 'ticketCard',
  ticketLocalTransfer: 'ticketLocalTransfer',
  internationalTicket: 'internationalTicket',
  dataManagementTicket: 'DataManagement',
  fraud: 'fraud',
  success: 'success',
  ticketDataViewer: 'ticketDataViewer',
  ticketDigitalStore: 'ticketDigitalStore',
  digitalStoreOrderSelection: 'digitalStoreOrderSelection',
  digitalStoreItemSelection: 'digitalStoreItemSelection',
};

export const BENEFICIARIES_TYPE = {
  INTERNATIONAL: 'INTERNATIONAL',
  LOCAL: 'LOCAL',
  URPAY: 'URPAY',
};

export const CARD_STATUS = {
  NORMAL: '00',
  PIN_TRIES_EXCEEDED: '01',
  NOT_YET_ISSUED: '02',
  CARD_EXPIRED: '03',
  LOST: '04',
  STOLEN: '05',
  CUSTOMER_CLOSE: '06',
  BANK_CANCELLED: '07',
  FRAUD: '08',
  DAMAGED: '09',
  PENDING_ISSUANCE: '20',
  CARD_EXTRACTED: '21',
  EXTRACTION_FAILED: '22',
  FAILED_PRINTING_BULK: '23',
  FAILED_PRINTING_INST: '24',
  PENDING_ACTIVATION: '30',
  SAFE_BLOCK: '50',
  TEMPORARY_BLOCK: '51',
  PREMIUM_DEACTIVATED: '54',
};

export const cardsLabeles = {
  '0001': {
    icon: 'VisaLogoCard',
    labelDigital: 'Cards.PlatinumDigital.Type',
    labelPhysical: 'Cards.PlatinumPhysical.Type',
  },
  '0003': {
    icon: 'MadaLogoCard',
    labelDigital: 'Cards.MadaDigital.Type',
    labelPhysical: 'Cards.MadaPhysical.Type',
  },
  '0004': {
    icon: 'VisaLogoCard',
    labelDigital: 'Cards.SignatureDigital.Type',
    labelPhysical: 'Cards.SignaturePhysical.Type',
  },
  '0005': {
    icon: 'VisaLogoCard',
    labelDigital: 'Cards.AlahliDigital.Type',
    labelPhysical: 'Cards.AlahliPhysical.Type',
  },
};

export const CARD_TYPE = {
  PHYSICAL: 'PHYSICAL',
  DIGITAL: 'DIGITAL',
};

export const SERVICE_CATEGORIES = {
  WALLET_MANAGEMENT: 'Wallet Management',
  CARDS: 'Cards',
  LOCAL_TRANSFER: 'Local Transfer',
  INTERNATIONAL_TRANSFER: 'International Transfer',
  WALLET_MANAGEMENT_2: 'Having Trouble Using The App (Active)',
  DATA_MANAGEMENT: 'Data Management',
};

export const TICKET_STATUS_CATEGORIES = {
  OPENED: 'Opened',
  COMPLETED: 'Completed',
};

export const TICKET_STATUS = {
  OPENED: 'Opened',
  COMPLETED: 'Completed',
  Created: 'Created',
  Processing: 'Processing',
  Cancelled: 'Cancelled',
  Resolved: 'Resolved',
};

export const CALL_CUSTOMER_CARE = {
  FROM_SAUDI: () =>
    remoteConfig.getGeneralConfig()?.helpAndSupport?.telFromSaudi,
  From_OTHER_COUTRIES: () =>
    remoteConfig.getGeneralConfig()?.helpAndSupport?.telFromOtherCountries,
  EMAIL: () => remoteConfig.getGeneralConfig()?.helpAndSupport?.contactEmail,
};

export const descriptionLengthLimit = () =>
  remoteConfig.getGeneralConfig()?.helpAndSupport?.descriptionLength;

export const descriptionMinLength = () =>
  remoteConfig.getGeneralConfig()?.helpAndSupport?.descriptionMinLength || 1;

export const SERVICES_IDS = {
  CARDS: 'cards',
  INTERNATIONAL_TRANSFER: 'internationalTransfer',
  LOCAL_TRANSFER: 'localTransfer',
  URPAYSTORE: 'urpayStore',
  WALLET_MANAGEMENT: 'walletManagement',
  DATA_MANAGEMENT: 'dataManagement',
  DIGITAL_STORE: 'digitalStore',
};

export const ACTION_TYPE = {
  ROUTE: 'route',
  MARKDOWN: 'markdown',
};

export const REOPRN_REASONS = {
  ACCOUNT_NOT_ACTIVE: 'The account still not active',
  AMOUNT_NOT_REFUNDED: 'The amount still not refunded',
  AMOUNT_NOT_RECEIVED: 'The amount still not received',
  TECHNICAL_ISSUE: 'The Technical issue still not resolved',
};
export const TICKET_CLASSIFICATION_CODES = {
  FRAUD: {DEACTIVATE_WALLET: 'NWMR004'},
  WALLET_MANAGEMENT: {
    FAILURE_IN_USING_APP: {ACTIVE: 'NWMT004', INACTIVE: 'NCC0014'},
    NAFATH: 'NCC0027',
  },
  CARDS: {
    ISSUE_IN_CARD_INFO: 'NCC0058',
    CAN_NOT_USE_CARD: {ACTIVE: 'NCC0074', INACTIVE: 'Ndeactivate'},
    ADDING_CARD_WEBSITE: 'NCCT001',
    DELAY_CARD_DELIVERY: 'NMCD001',
    ADDING_CARD_VIRTUAL_WALLET: 'NWIR010',
  },
  LOCAL_TRANSFER: {
    DELAY_CREATING_TRANSACTION_BENEFICIARY: 'NCC0003',
    ENTERED_WRONG_INFORMATION: 'NLTD003',
    BENEFICIARY: {
      ADD_BENEFICIARY: 'NCC0024',
      ACTIVATE_BENEFICIARY: 'NLTF002',
      MODIFY_BENEFICIARY: 'NLTR001',
      EDITING_BENEFICIARY: 'CWL01',
    },
  },
  INTERNATIONAL_TRANSFER: {
    DELAY: 'SELECTED',
    CARRY_ON_TRANSFERRIN: 'NIND002',
    CANCEL_THE_TRANSACTION: 'NCC0060',
    NPAY_MONEY_GRAM_REVERSAL: 'NPAY_MONEY_GRAM_REVERSAL',
    NPAY_MONEY_GRAM: 'NPAY_MONEY_GRAM',
    AVAILABLE: 'AVAILABLE',
    NPAY_MONEY_GRAM_REVERSAL_2: 'NPAY_MONEY_GRAM_REVERSAL_2',
    NPAY_MONEY_GRAM_2: 'NPAY_MONEY_GRAM_2',
  },
  DATA_MANAGEMENT: {
    DELETE_PERSONAL_INFORMATION: 'CWD001',
    DATA_DELETION_REQUEST: 'CWD002',
    DATA_UPDATE_REQUEST: 'CWD003',
    DATA_ACCESS_REQUEST: 'CWD004',
  },
};

export const BENEFICIARY_STATUS = {
  INACTIVE: 'INACTIVE',
  PENDING: 'PENDING',
  ACTIVE: 'ACTIVE',
};
