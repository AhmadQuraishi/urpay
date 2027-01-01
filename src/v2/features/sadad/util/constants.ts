export const PAYMENT_TYPES = {
  PREPAID: 'PREPAID',
  POSTPAID: 'POSTPAID',
} as const;

export const BILL_TYPES = {
  PREPAID: 'Prepaid',
  POSTPAID: 'Postpaid',
} as const;

export const BILL_STATUSES = {
  BILL_PAID: 'BillPaid',
  POST_PAID: 'PostPaid',
  BILL_UNPAID: 'BillUnpaid',
  BILL_PARTIAL_PD: 'BillPartialPd',
  BILL_OVER_PD: 'BillOverPd',
  BILL_DEACTIVE: 'BillDeactive',
} as const;

export const BILL_CASES = {
  DEACTIVATED: 'Deactivated',
  PAY_EXACT: 'PayExact',
  PAID_EXACT: 'PaidExact',
  UNPAID_ACCEPTS_PARTIAL: 'Unpaid_AcceptsPartial',
  PAID_ACCEPTS_OVERPAY: 'Paid_AcceptsOverpay',
  OVERPAID_ACCEPTS_OVERPAY: 'Overpaid_AcceptsOverpay',
  PARTIALLY_PAID: 'PartiallyPaid',
  PREPAID_BILL: 'PrepaidBill',
  ASSOCIATION_NEEDED: 'AssociationNeeded',
} as const;

export const SERVICES_META = {
  All: {
    iconName: 'Element3',
    backgroundColor: '#DF235F',
  },
  'Telecom and Internet': {
    iconName: 'Simcard',
    backgroundColor: '#FB6666',
  },
  Utilities: {
    iconName: 'Electricity',
    backgroundColor: '#9E36CF',
  },
  Municipalities: {
    iconName: 'Building',
    backgroundColor: '#E49700',
  },
  Education: {
    iconName: 'RulerPen',
    backgroundColor: '#07B293',
  },
  'Banking and Finance': {
    iconName: 'Bank',
    backgroundColor: '#36C6CF',
  },
  'Government services': {
    iconName: 'Courthouse',
    backgroundColor: '#8265F5',
  },
  Airlines: {
    iconName: 'Airplane',
    backgroundColor: '#2F8D56',
  },
  Other: {
    iconName: 'ElementPlus',
    backgroundColor: '#5A5A5A',
  },
} as const;

export const SORT_BY = {
  DUE_DATE: 'dueDate',
  COST: 'cost',
} as const;

export const ORDER_BY = {
  ASC: 'Ascending',
  DESC: 'Descending',
} as const;

export const SCHEDULE_STATUS = {
  PAUSE: 'PAUSE',
  RESUME: 'RESUME',
  CANCEL: 'CANCEL',
} as const;

export const SCHEDULE_USER_STATUS = {
  PAID: 'PAID',
  FAILED: 'FAILED',
  UPCOMING: 'UPCOMING',
  LIMIT_EXCEEDED: 'LIMIT_EXCEEDED',
  PARTIAL_PAYMENT_NOT_ALLOWED: 'PARTIAL_PAYMENT_NOT_ALLOWED',
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
  PARTIALLY_PAID: 'PARTIALLY_PAID',
  UNDER_PROCESSING: 'UNDER_PROCESSING',
};
