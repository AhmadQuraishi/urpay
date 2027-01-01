import {Util} from 'urpay/utils/index';
import type {SurveyTemplateType} from '../constants/constants';
import {INTERNATIONAL_TRANSFER_STATUS} from '../constants/constants';
import {LabelTranslationType} from 'src/v2/components/atoms/text';

export const isInternationalTransaction = (
  transactionRequestType: string
): boolean => {
  const internationalTypes = [
    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
    Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER,
    Util.Constants.TRANSACTION_REQUEST_TYPES.GLOBAL_WALLET_TRANSFER,
    Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH,
    Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT,
    Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_WALLET_TRANSFER,
    Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER,
    Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT,
    Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER,
    Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH,
    Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_ACCOUNT_DEPOSIT,
  ];
  return internationalTypes.includes(transactionRequestType);
};

export const isCardTransactionType = (
  transactionRequestType: string
): boolean => {
  return (
    Util.Constants.CARDS_TRANSACTION_REQUEST_TYPES.indexOf(
      transactionRequestType
    ) > -1
  );
};

export const isSawaRechargeTransaction = (
  transactionRequestType: string
): boolean => {
  return (
    transactionRequestType ===
    Util.Constants.TRANSACTION_REQUEST_TYPES.SAWA_RECHARGE
  );
};

export const getSurveyTypeByTransactionType = (
  transactionRequestType: string
): SurveyTemplateType | undefined => {
  // Import SurveyTemplate dynamically to avoid circular dependencies
  const {SurveyTemplate} = require('../constants/constants');

  const trxTypeMapping: Record<string, SurveyTemplateType> = {
    [Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM]:
      SurveyTemplate.CSAT_MONEY_GRAM,
    [Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE]:
      SurveyTemplate.CSAT_W2W,
    [Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_TOPUP]:
      SurveyTemplate.CSAT_W2W,
    [Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ECOM_CLEARANCE]:
      SurveyTemplate.CSAT_CARD_PAYMENT,
    [Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS_CLEARANCE]:
      SurveyTemplate.CSAT_CARD_PAYMENT,
    [Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM_CLEARANCE]:
      SurveyTemplate.CSAT_CARD_PAYMENT,
  };

  return trxTypeMapping[transactionRequestType];
};


export const parseAmountFromString = (
  value: string
): {amount: string; currency: string} | null => {
  if (!value || typeof value !== 'string') {
    return null;
  }

  const match = value
    ?.trim()
    ?.match(
      /^(?:([\d,]+\.?\d*)\s*(?:sar|ريال)|(?:sar|ريال)\s*([\d,]+\.?\d*))$/i
    );
  if (!match) {
    return null;
  }

  const amount = match[1] ?? match[2];
  return {
    amount: amount.replace(/,/g, ''),
    currency: 'SAR',
  };
};

export interface ITransferStatusConfig {
  value: string;
  label: LabelTranslationType;
  colorKey: string;
  backgroundColorKey: string;
  percentage: number;
  iconName?: string;
}

export const getTransferStatusConfig = (
  status?: string
): ITransferStatusConfig | null => {
  const STATUS = INTERNATIONAL_TRANSFER_STATUS;

  switch (status) {
    case STATUS.SENT:
      return {
        value: status,
        label: {key: 'TransactionProgress.Status.Label1'},
        percentage: 25,
        colorKey: 'border_action',
        backgroundColorKey: 'background_light_accent',
        iconName: 'sendMessage#revamp',
      };
    case STATUS.PENDING_RELEASE:
    case STATUS.ONHOLD:
    case STATUS.ON_HOLD:
      return {
        value: status,
        label: {key: 'TransactionProgress.Status.Label2'},
        percentage: 25,
        colorKey: 'border_action',
        backgroundColorKey: 'background_light_accent',
        iconName: 'pending#revamp',
      };
    case STATUS.PROCESSING:
    case STATUS.PRCSS:
    case STATUS.PENDING_WITH_PARTNERBANK:
      return {
        value: status,
        label: {key: 'TransactionProgress.Status.Label6'},
        percentage: 50,
        colorKey: 'border_warning',
        backgroundColorKey: 'background_light_warning',
        iconName: 'pending#revamp',
      };
    case STATUS.IN_TRANSIT:
    case STATUS.TRANSFER_UNAVAILABLE:
      return {
        value: status,
        label: {key: 'TransactionProgress.Status.Label5'},
        percentage: 50,
        colorKey: 'primary_turquoise_500',
        backgroundColorKey: 'primary_turquoise_50',
        iconName: 'userLocation#revamp',
      };
    case STATUS.AVAILABLE:
    case STATUS.AVAIL:
      return {
        value: status,
        label: {key: 'TransactionProgress.Status.Label4'},
        percentage: 50,
        colorKey: 'primary_turquoise_500',
        backgroundColorKey: 'primary_turquoise_50',
        iconName: 'userLocation#revamp',
      };
    case STATUS.AMENDMENT_IN_PROGRESS:
      return {
        value: status,
        label: {key:'TransactionProgress.Status.Label9'},
        percentage: 50,
        colorKey: 'border_warning',
        backgroundColorKey: 'background_light_warning',
        iconName: 'pending#revamp',
      };
    case STATUS.CANCELLATION_IN_PROGRESS:
      return {
        value: status,
        label: {key:'TransactionProgress.Status.Label8'},
        percentage: 50,
        colorKey: 'border_warning',
        backgroundColorKey: 'background_light_warning',
        iconName: 'pending#revamp',
      };
    case STATUS.DELIVERED:
      return {
        value: status,
        label: {key: 'TransactionProgress.Status.Label12'},
        percentage: 100,
        colorKey: 'content_positive',
        backgroundColorKey: 'background_light_positive',
      };
    case STATUS.RECEIVED:
    case STATUS.RECVD:
      return {
        value: status,
        label: {key: 'TransactionProgress.Status.Label14'},
        percentage: 100,
        colorKey: 'content_positive',
        backgroundColorKey: 'background_light_positive',
      };
    case STATUS.REJECTED:
      return {
        value: status,
        label: {key: 'TransactionProgress.Status.Label10'},
        percentage: 100,
        colorKey: 'content_negative',
        backgroundColorKey: 'background_light_negative',
        iconName: 'rejected#revamp',
      };
    case STATUS.REFUNDED:
    case STATUS.REFND:
      return {
        value: status,
        label: {key: 'TransactionProgress.Status.Label13'},
        percentage: 100,
        colorKey: 'content_positive',
        backgroundColorKey: 'background_light_positive',
      };
    case STATUS.CANCELLED:
    case STATUS.CANCL:
      return {
        value: status,
        label: {key: 'TransactionProgress.Status.Label11'},
        percentage: 100,
        colorKey: 'content_negative',
        backgroundColorKey: 'background_light_negative',
        iconName: 'cancel#revamp',
      };
    default:
      return getTransferStatusConfig(STATUS.SENT);
  }
};
