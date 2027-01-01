import type {
  FrequencyAPIParamsT,
  WeekDayT,
} from 'src/v2/features/sadad/components/scheduleFields/types';

import type {APIResponseT} from 'src/api/index.types';

export interface SadadInterface {
  GetSadadBillerDetails(req: string): APIResponseT<SadadBillerDetailsResType>;

  GetSadadBillersList(): APIResponseT<SadadBillersListResType>;

  GetSavedSadadBills(): APIResponseT<GetSavedSadadBillsResType>;

  GetSadadBillDetails(
    req: SadadBillsDetailsReqType
  ): APIResponseT<SadadBillDetailsResType>;

  AddSadadBill(req: AddSadadBillReqType): APIResponseT<any>;

  InitiSadadBulkPayment(req: SadadBillBulkInitiateReqType): APIResponseT<any>;

  ValidSadadBulkPayment(
    req: SadadBillBulkValidateReqType
  ): APIResponseT<SadadBillBulkValidateResType>;

  DeleteSadadBill(req: SadadBillDeleteReqType): APIResponseT<any>;

  UpdateSadadBill(req: UpdateSadadBillReqType): APIResponseT<any>;

  ValidateScheduleSadadBill(req: ScheduleSadadBillReqType): APIResponseT<any>;

  ScheduleSadadBill(req: ScheduleSadadBillReqType): APIResponseT<any>;

  UpdateBillScheduled(req: ScheduleSadadBillReqType): APIResponseT<any>;

  UpdateScheduledBillStatus(
    req: UpdateScheduledStatusReqType
  ): APIResponseT<any>;

  GetSadadScheduledBills(
    req: ScheduleSadadListReqType
  ): APIResponseT<GetScheduledPaymentsListAPIResType>;

  GetScheduledDePayments(
    req: GetScheduledDuePaymentsReqType
  ): APIResponseT<GetScheduledDuePaymentsResType>;
}

export type SadadBillerType = {
  SADADServiceType: string;
  billerId: string;
  billerLogoURL: string;
  billerName: string;
  serviceTypeAr: string;
  serviceTypeEn: string;
};

export type SadadBillersListType = SadadBillerType[];
export type SadadBillersListResType = {SADADBillersList: SadadBillerType[]};

export type SadadBillerDetailsType = {
  accountNumberFlag: string;
  billNumberFlag: string;
  lengthMax: string;
  lengthMin: string;
  preferredLabelAR: string;
  preferredLabelEN: string;
  typeOfPayment: string;
  typeOfPaymentDescAr: string;
  typeOfPaymentDescEn: string;
  vatFlag: string;
  vatPercentage: string;
  feesAmount: string;
  feesVatAmount: string;
};

export type SadadBillerDetailsResType = {
  BillerDetails: SadadBillerDetailsType[];
};

export type SadadSavedBillType = {
  alias?: string;
  savedNeededFlag?: boolean;
  billAmount?: string | number;
  billId: string;
  billNumber?: string;
  billStatusCode: string;
  billerId: string;
  billerLogoURL?: string;
  billingAccount?: string;
  dueDate?: string;
  exactePayment: string;
  maxPaymentAmount?: number;
  minPaymentAmount?: number;
  paymentAllowedValues?: string;
  serviceType?: string;
  typeOfPayment?: 'POSTPAID' | 'PREPAID';
  vatFlag?: 'Y' | 'N';
  vatPercentage?: string;
  selected?: boolean;
  billerNameAr?: string;
  billerNameEn?: string;
  isRecurring?: boolean;
};

export type GetSavedSadadBillsResType = {
  sadadBills: Array<SadadSavedBillType>;
};

export type SadadBillsDetailsReqType = {
  billingAccount: string;
  billerID: string;
  includePaymentRanges?: boolean;
  includePayments?: boolean;
  includeExactPayment?: boolean;
  includePaidBills?: boolean;
  includeBillSummaryAmount?: boolean;
  IDNumber: string;
  IDType: string;
  billNumber: string;
  serviceType: string;
  startDate?: string;
  endDate?: string;
  maxBills?: number;
  TypeOfPmt: string;
  AssociateFlag: string;
};

export type SadadBillRecordType = {
  billMessageText: string;
  serviceType: string;
  billerID: string;
  billStatusCode: string;
  displayLabelList: [
    {
      languagePreference: string;
      text: string;
    },
  ];
  billCategory: string;
  dueDate: string;
  exactPaymentRequired: boolean;
  billingAccount: string;
  closeDate: string;
  expiryDate: string;
  billReferenceInfo: string;
  paymentRangesList: [
    {
      rangesList: [
        {
          paymentRangesLower: number;
          paymentRangesUpper: number;
        },
      ];
      billType: string;
    },
  ];
  billAmount: number | string;
  customerType: string;
  supercedeBillNumber: string;
  billPaymentStatusList: [
    {
      paymentStatusCode: string;
      amount: boolean;
      paymentTransactionIDList: [
        {
          paymentTransactionIDType: string;
          paymentTransactionID: string;
        },
      ];
      effectiveDate: string;
    },
  ];
  billMessageLanguagePreference: string;
  billSummaryAmountList: [
    {
      billSummaryAmountType: string;
      amount: number;
      shortDescriptionList: [
        {
          languagePreference: 'AR' | 'EN';
          text: string;
        },
      ];
      billSummaryAmountCode: string;
    },
  ];
  billNumber: string;
  openDate: string;
  checkDigit: string;
  billCycle: string;
  timestamp: string;
  vatFlag: string;
  vatPercentage: string;
};

export type SadadBillDetailsResType = {
  messageLanguagePreference: 'AR' | 'EN';
  messageText: string;
  errorList: [
    {
      errorMessage: string;
      errorCode: number;
    },
  ];
  billRecordsList: Array<SadadBillRecordType>;
  billingAccount: string;
  billerID: string;
  billNumber: string;
  maxPaymentAmount: number;
  minPaymentAmount: number;
  paymentAllowedValues: string;
};

export type AddSadadBillReqType = {
  alias: string;
  billNumber: string;
  billerId: string;
  billingAccount: string;
  serviceType: string;
  typeOfPayment: string;
};

export type SadadBillDeleteReqType = {
  billId: string;
};

export type UpdateSadadBillReqType = {
  billId: string;
  alias: string;
};

export type SadadBillBulkInitiateReqType = {
  walletNumber: string;
  payments: {
    billAmount: {
      currency: string;
      value: number;
    };
    billCategory: string;
    billNumber: string;
    billerId: string;
    billingAccount: string;
    sadadTransactionType: string;
    serviceType: string;
    typeOfPayment: string;
  }[];
  poiNumber: string;
  poiType: string;
};

export type SadadBulkValidateReqPaymentObjType = {
  billAmount: {
    currency: string;
    value: number;
  };
  billCategory: string;
  billNumber: string;
  billerId: string;
  billingAccount: string;
  sadadTransactionType: string;
  serviceType: string;
  typeOfPayment: string;
};

export type SadadBillBulkValidateReqType = {
  walletNumber: string;
  payments: Array<SadadBulkValidateReqPaymentObjType>;
  poiNumber: string;
  poiType: string;
};

export type SadadBulkValidateResPaymentObjType = {
  billAmount: {
    currency: string;
    value: number;
  };
  billAmountWithVat: {
    currency: string;
    value: number;
  };
  billCategory: string;
  billNumber: string;
  billerId: string;
  billingAccount: string;
  paymentValidationStatus: string;
  sadadTransactionType: string;
  serviceType: string;
  typeOfPayment: string;
};

export type SadadBillBulkValidateResType = {
  isValid: true;
  payments: Array<SadadBulkValidateResPaymentObjType>;
  totalPaymentAmount: {
    currency: string;
    value: number;
  };
};

export type ScheduleSadadBillReqType = FrequencyAPIParamsT & {
  walletNumber: string;
  billId: string;
  transactionRequestType: 'SADAD_BILL_PAYMENT';
  typeOfPmt: 'POSTPAID';
  maximumAmount: number;
  allowPartialPayment?: boolean;
  billPaymentDetails: {
    billerId: string;
    billerName: string;
    billNumber: string;
    billingAccount: string;
    billNickname: string;
  };
  scheduledPaymentId?: string;
};

export type ScheduleBillStatus =
  | 'ACTIVE'
  | 'CANCELLED'
  | 'COMPLETED'
  | 'PAUSED';

export type ScheduleSadadListReqType = {
  featurePaymentType: 'SADAD' | 'TELECOM_RECHARGE';
  limit: number;
  nextProcessingDate?: string;
  offset: number;
  paymentTargetId?: string;
  sortByList?: Array<string>;
  sortDirectionList?: 'ASC' | 'DESC';
  status?: ScheduleBillStatus[];
};

export enum FeaturePaymentType {
  SADAD = 'SADAD',
  TELECOM_RECHARGE = 'TELECOM_RECHARGE',
}

export enum PaymentFrequency {
  BIWEEKLY = 'BIWEEKLY',
  DAILY = 'DAILY',
  MONTHLY = 'MONTHLY',
  ONCE = 'ONCE',
  WEEKLY = 'WEEKLY',
}

export enum PaymentStatus {
  ACTIVE = 'ACTIVE',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
  PAUSED = 'PAUSED',
}

export interface GetScheduledPaymentsListAPIResType {
  count: number;
  scheduledPayment: SadadScheduledConfigT[];
}

export type SadadScheduledDuePayments = {
  cancelScheduledPayment?: boolean;
  dueDate?: string;
  id?: string;
  ineligibilityCode?: string;
  ineligibilityReason?: string;
  lastUpdateTimestamp?: string;
  notificationEventCode?: string;
  paidAmount?: number;
  paymentType?: PaymentType;
  retryCount?: number;
  scheduledPaymentId?: string;
  status?: DuePaymentStatus;
  transactionId?: string;
  userDisplayedStatus?: string;
};

export enum PaymentType {
  FULL = 'FULL',
  PARTIAL = 'PARTIAL',
}

export enum DuePaymentStatus {
  FAILED = 'FAILED',
  INITIATED = 'INITIATED',
  PENDING = 'PENDING',
  RETRYING = 'RETRYING',
  SUCCESS = 'SUCCESS',
}

export type GetScheduledDuePaymentsResType = {
  duePayments: SadadScheduledDuePayments[];
  count: number;
};

export type GetScheduledDuePaymentsReqType = {
  limit: number;
  offset: number;
  scheduledPaymentId?: string;
  dueDate?: string;
  status?: DuePaymentStatus;
};

export interface SadadScheduledConfigT {
  amount: number;
  cancellationReason: string;
  createAndUpdateDetails: CreateAndUpdateDetailsResource;

  paymentFrequency: PaymentFrequency;
  startDate: string;
  endDate: string;
  executionDate: string;
  weekDay: WeekDayT;
  monthDay: number;
  featurePaymentType: FeaturePaymentType;
  isPartialPaymentAllowed: boolean;

  id: string;
  nextProcessingDate: string;
  partyId: string;

  paymentDetails: {
    billerId: string;
    billerName: string;
    billingAccount: string;
    billNumber: string;
    billNickname: string;
  };
  paymentSequenceNumber: string;
  paymentTargetId: string;

  poiId: string;
  poiType: string;

  status: PaymentStatus;

  topicName: string;
  totalPayments: number;
  transactionRequestType: string;

  walletNumber: string;
}

export interface CreateAndUpdateDetailsResource {
  createDate: string;
  createUser: string;
  updateDate: string;
  updateUser: string;
}

export type UpdateScheduledStatusReqType = {
  action: 'PAUSE' | 'RESUME' | 'CANCEL';
  cancellationReason?: string;
  scheduledPaymentId: string;
};
