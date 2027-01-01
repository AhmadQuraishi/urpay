import type {APIResponseT} from 'src/api/index.types';

export interface MOIInterface {
  GetSadadMOIBillersController(
    req: SadadMOIBillersControllerReqType
  ): APIResponseT<GetSadadMOIBillersControllerResType>;

  GetSadadMOIBillersList(): APIResponseT<GetSadadMOIBillersListResType>;

  ExecuteSadadMOIBillPayment(
    req: ExecuteSadadMOIBillPaymentReqType
  ): Promise<any>;

  RefundSadadMOIBillPayment(
    req: RefundSadadMOIBillPaymentReqType
  ): Promise<any>;

  GetSadadMOIFees(
    req: SadadMOIFeesReqType,
    invalidate: boolean
  ): APIResponseT<SadadMOIFeeResType>;

  GetSadadMOIBillersControllerService(
    req: SadadMOIBillersControllerServiceReqType
  ): APIResponseT<GetSadadMOIBillersControllerServiceResType>;
}

export type ExecuteSadadMOIBillPaymentReqType = {
  sadadPaymentId: string;
  walletNumber: string;
  billerID: string;
  serviceID: string;
};

export type RefundSadadMOIBillPaymentReqType = {
  POINumber: string;
  POIType: string;
  billerId: string;
  refundRequestDetails: {
    fieldNameEn: string;
    fieldSequence: string;
    fieldValue: string;
  }[];
  serviceId: string;
  walletNumber: string;
};

export type SadadMOIBillersControllerReqType = {
  billerId: string;
};

export type SadadMOIServiceItemType = {
  serviceCode: string;
  serviceId: string;
  serviceNameAr: string;
  serviceNameEn: string;
  isRefundable: boolean;
};

export type GetSadadMOIBillersControllerResType = {
  services: SadadMOIServiceItemType[];
};

export type SadadMOIFeesReqType = {
  billerID: string;
  serviceID: string;
  IDType: string;
  IDNumber: string;
  firstServiceAttributeKey: string;
  firstServiceAttributeValue: string;
  secondServiceAttributeKey: string;
  secondServiceAttributeValue: string;
  thirdServiceAttributeKey: string;
  thirdServiceAttributeValue: string;
  fourthServiceAttributeKey: string;
  fourthServiceAttributeValue: string;
  fifthServiceAttributeKey: string;
  fifthServiceAttributeValue: string;
  sixthServiceAttributeKey: string;
  sixthServiceAttributeValue: string;
  seventhServiceAttributeKey: string;
  sevenServiceAttributeValue: string;
  walletNumber: string;
};
export type SadadMOIBillersControllerServiceReqType = {
  mode: string;
  serviceId: string;
};

export type SadadMOIBillerType = {
  billerCode: string;
  billerId: string;
  billerLogoURL: string;
  billerNameAr: string;
  billerNameEn: string;
  isRefundable: boolean;
};

export type GetSadadMOIBillersListResType = {
  billers: SadadMOIBillerType[];
};

export type SadadMOIFieldType = {
  fieldId: string;
  fieldCode: string;
  fieldSequence: string;
  fieldNameEn: string;
  fieldNameAr: string;
  fieldInputType: 'NUMERIC' | 'DATE_HIJRI' | 'DATE' | 'LIST';
  fieldMinLength: number;
  fieldMaxLength: number;
  isRefundField: boolean;
  isRequiredField: boolean;
  parentFieldId?: string;
  autoFillIdType: 'IQA' | 'NAT' | 'ALL';
  isAutoFill: boolean;
  values?: {
    NO_PARENT?: Array<string>;
    [k: string]: Array<string>;
  };
};

export type SadadMOIFieldValueType = {
  valueId: string;
  valueCode: string;
  valueEn: string;
  valueAr: string;
};

export type SadadMOIBillerServiceType = {
  serviceId: string;
  serviceCode: string;
  serviceNameEn: string;
  serviceNameAr: string;
  fields: {[k: string]: SadadMOIFieldType};
  values?: {[k: string]: SadadMOIFieldValueType};
};

export type GetSadadMOIBillersControllerServiceResType = {
  services: SadadMOIBillerServiceType[];
};

export type SadadMOIFeeItem = {
  feeAmount: string;
  violationNumber: string;
  feeAmountCurrency: string;
  violationAmount: string;
  violationAmountCurrency: string;
  feeType: string;
};

export type SadadMOIFeeResType = {
  Status: string;
  SadadErrorCode: string;
  errorDescription: string;
  SADADPaymentID: string;
  BeneficiaryName: string;
  PayableAmount: string;
  PayableAmountCurrency: string;
  UnusedBalanceAmount: string;
  UnusedBalanceCurrency: string;
  TotalAmount: string;
  TotalAmountCurrency: string;
  paymentsList?: Array<SadadMOIFeeItem>;
};
