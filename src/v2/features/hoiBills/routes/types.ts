import type {NativeStackNavigationProp} from '@react-navigation/native-stack';

import type {
  HoiUtilityAccountInquiryResType,
  HoiUtilityAmountType,
  HoiUtilityCountryType,
  HoiUtilityOperatorType,
  HoiUtilityProductType,
} from 'src/v2/features/hoiBills/api/types';
import type {PrivateRoutes} from 'src/v2/routes/RoutesList';

export type CountryItemType = {
  label: string;
  value: string;
  countryCode: string;
} & HoiUtilityCountryType;

export type OperatorItemType = {
  id: string;
  name: string;
  logoUrl?: string;
  [key: string]: any;
} & HoiUtilityOperatorType;

export type ProductItemType = {
  id: string;
  name: string;
  currency?: string;
  destinationCurrency?: string;
  minAmount?: number;
  maxAmount?: number;
  serviceType?: string;
  paymentType?: string;
  paymentCurrencyType?: string;
  transactionRequiredFieldsJson?: string;
  receiverRequiredFieldsJson?: string;
  [key: string]: any;
} & HoiUtilityProductType;

export type AccountInquiryType = HoiUtilityAccountInquiryResType & {
  [key: string]: any;
};

export type ExecutePayloadType = {
  amount?: HoiUtilityAmountType;
  fees?: HoiUtilityAmountType;
  originalAmount?: HoiUtilityAmountType;
  conversionRate?: any;
  paymentCurrencyType?: string;
  productId: string;
  transactionRequiredFields: Record<string, string>;
  receiverRequiredFields: Record<string, string>;
  providerName: string;
  walletNumber?: string;
  totalLocalAmountDue?: HoiUtilityAmountType;
};

export type HOIBillsStackParamList = {
  [PrivateRoutes.HOI_BILLS.COUNTRY]: undefined;
  [PrivateRoutes.HOI_BILLS.PROVIDERS]: {
    country: CountryItemType;
  };
  [PrivateRoutes.HOI_BILLS.PRODUCTS]: {
    country: CountryItemType;
    provider: OperatorItemType;
  };
  [PrivateRoutes.HOI_BILLS.FORM]: {
    country: CountryItemType;
    provider: OperatorItemType;
    product: ProductItemType;
  };
  [PrivateRoutes.HOI_BILLS.CONFIRMATION]: {
    country: CountryItemType;
    provider: OperatorItemType;
    product: ProductItemType;
    accountInquiry: AccountInquiryType;
    transactionRequiredFields: Record<string, string>;
    executePayload: ExecutePayloadType;
  };
  [PrivateRoutes.HOI_BILLS.OTP]: {
    country: CountryItemType;
    provider: OperatorItemType;
    product: ProductItemType;
    accountInquiry: AccountInquiryType;
    transactionRequiredFields: Record<string, string>;
    executePayload: ExecutePayloadType;
  };
  [PrivateRoutes.HOI_BILLS.SUCCESS]: {
    accountInquiry: AccountInquiryType;
  };
};

export type HOIBillsNavigationProp =
  NativeStackNavigationProp<HOIBillsStackParamList>;
