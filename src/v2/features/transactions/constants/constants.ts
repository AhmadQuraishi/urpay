import {FilterOption} from '../components/molecules/searchFilterBar/type';
import Constants from 'src/util/constants';

export const FILTER_OPTIONS: FilterOption[] = [
  {
    labelKey: 'TransactionType.Tab',
    type: 'transactionType',
  },
  {
    labelKey: 'Date.Tab',
    type: 'date',
  },
  {
    labelKey: 'Amount.Tab',
    type: 'amount',
  },
  {
    labelKey: 'CardType.Tab',
    type: 'cardType',
  },
  {
    labelKey: 'Beneficiary.Tab',
    type: 'beneficiary',
  },
];

export interface TransactionCategoryOption {
  id: string;
  label: string;
  value: string;
  iconName: string;
}

export const TRANSACTION_CATEGORIES: TransactionCategoryOption[] = [
  {
    id: '1',
    label: 'neopTransactions.ByType.Option5',
    value: 'INCOMING_TRANSFER',
    iconName: 'RevampIncomingType',
  },
  {
    id: '2',
    label: 'neopTransactions.ByType.Option4',
    value: 'OUTGOING_TRANSFER',
    iconName: 'RevampOutgoingType',
  },
  {
    id: '3',
    label: 'neopTransactions.ByType.Option8',
    value: 'PURCHASE',
    iconName: 'RevampPurchaseType',
  },

  {
    id: '4',
    label: 'neopTransactions.ByType.Option1',
    value: 'PAYMENTS',
    iconName: 'RevampPaymentTYpe',
  },
  {
    id: '5',
    label: 'neopTransactions.ByType.Option2',
    value: 'CASHBACK',
    iconName: 'RevampCashBackType',
  },

  {
    id: '6',
    label: 'neopTransactions.ByType.Option7',
    value: 'REVERSED_CASHBACK',
    iconName: 'RevampReversedCashType',
  },
  {
    id: '7',
    label: 'neopTransactions.ByType.Option3',
    value: 'TOP_UP',
    iconName: 'RevampTopUpType',
  },
  {
    id: '8',
    label: 'neopTransactions.ByType.Option6',
    value: 'REFUND',
    iconName: 'RevampRefundType',
  },
  {
    id: '9',
    label: 'neopTransactions.ByType.Option9',
    value: 'REVERSED_TRANSACTION',
    iconName: 'RevampReversedTransactionType',
  },
  {
    id: '10',
    label: 'neopTransactions.ByType.Option10',
    value: 'ADMINISTRATIVE_FEES',
    iconName: 'RevampFeesType',
  },
  {
    id: '11',
    label: 'neopTransactions.ByType.Option11',
    value: 'WITHDRAWAL',
    iconName: 'RevampWithdrawalsType',
  },
  {
    id: '12',
    label: 'neopTransactions.ByType.Option12',
    value: 'DEPOSIT',
    iconName: 'RevampDepoisteType',
  },
  {
    id: '13',
    label: 'neopTransactions.ByType.Option13',
    value: 'COMPENSATION',
    iconName: 'RevampComponstationType',
  },
];

export const SurveyTemplate = {
  // For now we only support monthly #mbarghash

  CSAT_CARD_PAYMENT: 'CSAT_CARD_PAYMENT',
  CSAT_FOOD_PICKUP: 'CSAT_FOOD_PICKUP',
  CSAT_MONEY_GRAM: 'CSAT_MONEY_GRAM',
  CSAT_SOCIAL_EXPENSE_SETTLEMENT: 'CSAT_SOCIAL_EXPENSE_SETTLEMENT',
  CSAT_W2W: 'CSAT_W2W',
  NPS_MONTHLY: 'NPS_MONTHLY',
} as const;

export const SurveyStatus = {
  ANSWERED: 'ANSWERED',
  SKIPPED: 'SKIPPED',
  UNANSWERED: 'UNANSWERED',
} as const;

export type SurveyTemplateType =
  (typeof SurveyTemplate)[keyof typeof SurveyTemplate];
export type SurveyStatusType = (typeof SurveyStatus)[keyof typeof SurveyStatus];

/**
 * Card Product Code to Display Name Mapping
 * Maps internal product codes to user-friendly display names
 */
export const CARD_PRODUCT_CODE_TO_NAME: Record<string, string> = {
  '0001': 'Platinum Visa',
  '0003': 'MADA',
  '0004': 'Signature',
  '0005': 'Alahli Platinum Visa',
  '0009': 'MADA',
  '0011': 'STA',
};

/**
 * Card Product Code to API Enum Mapping
 * Maps internal product codes to API enum values
 */
export const CARD_PRODUCT_CODE_TO_ENUM: Record<string, string> = {
  '0001': 'PLATINUM_VISA',
  '0003': 'MADA',
  '0004': 'SIGNATURE',
  '0005': 'ALAHLI_PLATINUM_VISA',
  '0009': 'MADA',
  '0011': 'STA',
};

/**
 * Card API Enum to Display Name Mapping
 * Maps API enum values to user-friendly display names
 */
export const CARD_ENUM_TO_NAME: Record<string, string> = {
  'PLATINUM_VISA': 'Platinum Visa',
  'MADA': 'MADA',
  'SIGNATURE': 'Signature',
  'ALAHLI_PLATINUM_VISA': 'Alahli Platinum Visa',
  'STA': 'STA',
};

/**
 * Bank Code to Icon Name Mapping
 * Maps bank codes to icon names for beneficiary avatars
 */
export const BANK_CODE_TO_ICON: Record<string, string> = {
  'NCBKSAJE': 'banksAlahli',
  'ALBISARI': 'banksAlbilad',
  'BSFRSARI': 'banksAlfaranci',
  'INMASARI': 'banksAlinma',
  'BJAZSAJE': 'banksAljazirah',
  'RJHISARI': 'banksAlrajhi',
  'ARNBSARI': 'banksANB',
  'RIBLSARI': 'banksRiyadBank',
  'SABBSARI': 'banksSAB',
  'SIBCSARI': 'banksSaib',
};

export const TRANSACTION_STATUS = {
  INITIATED: 'Initiated',
} as const;

export const INTERNATIONAL_TRANSFER_STATUS = {
  ...Constants.INTERNATIONAL_TRANSACTION_STATUS,
  PENDING_RELEASE: 'PENDING_RELEASE',
  ONHOLD: 'ONHOLD',
  ON_HOLD: 'On_Hold',
  TRANSFER_UNAVAILABLE: 'TRANSFER_UNAVAILABLE',
  EXECUTED: 'Executed',
} as const;
