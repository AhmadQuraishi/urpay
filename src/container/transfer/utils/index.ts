import {Util} from 'src/util';

export const VALIDATE_FULL_NAME_INDONESIA =
  /^(?=.{1,50})(?!.* {2})(?!.*[^\sa-zA-Z])[a-zA-Z]{2,}( [a-zA-Z]{2,})*$/;

export const VALIDATE_FULL_NAME = /^[a-zA-Z]{2,}( [a-zA-Z]{2,}){0,103}$/;

export const checkIndonesiaCondition = (
  countryCode: string,
  deliveryOption?: string
) => {
  return (
    deliveryOption === Util.Constants.MTO_DELIVERY_OPTIONS.CASH_PICKUP &&
    countryCode === 'IDN'
  );
};

export const appendFullName = (name: string) =>
  name.trim().split(' ').length > 1 ? name : name + ' NOLASTNAME';

export const getWUTransactionRequestType = (deliveryOption) => {
  switch (deliveryOption) {
    case 'WILL_CALL':
      return Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER;
    case 'BANK_DEPOSIT':
      return Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT;
    case Util.Constants.MTO_DELIVERY_OPTIONS.MOBILE_WALLET:
      return Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER;
  }
};

export const getAndSplitBankName = (bankName: string) =>
  bankName?.includes('-')
    ? bankName?.split('-')?.slice(1)?.join('-')
    : bankName;
