/**
 * Business logic constants for Transfers module
 */

/**
 * Supported currencies for transfers
 */
export enum Currency {
  SAR = 'SAR',
  USD = 'USD',
}

/**
 * MTO Entitlement Keys - maps to customer entitlement codes
 */
export enum ItemEntitlementKey {
  H2H = 'H2H',
  RIA = 'RIA',
  WU = 'WU',
  MONEYGRAM = 'MONEYGRAM',
  TRANSFAST = 'TRANSFAST',
}

/**
 * OTP generation purposes
 */
export enum OTPPurpose {
  H2H_TRANSFER = 'H2H_TRANSFER',
  INTERNATIONAL_BENEFICIARY_TRANSFER = 'INTERNATIONAL_BENEFICIARY_TRANSFER',
}

/**
 * Delivery options for international transfers
 */
export enum DeliveryOption {
  BANK_DEPOSIT = 'BANK_DEPOSIT',
  CASH_PICKUP = 'CASH_PICKUP',
  WALLET_TRANSFER = 'WALLET_TRANSFER',
  WILL_CALL = 'WILL_CALL',
  DIRECT_TO_ACCT = 'DIRECT_TO_ACCT',
}

/**
 * Transfer service provider options
 */
export enum TransferOption {
  TRANSFAST = 'TRANSFAST',
  H2H = 'H2H',
  MONEYGRAM = 'MONEYGRAM',
  RIA = 'RIA',
  WU = 'WU',
}

/**
 * Transfer journey modes
 */
export enum TransferJourney {
  ESTIMATOR = 'ESTIMATOR',
  TRANSFER = 'TRANSFER',
  GLOBAL_WALLET_TRANSFER = 'GLOBAL_WALLET_TRANSFER',
  GLOBAL_WALLET_ADD_BENEFICIARY = 'GLOBAL_WALLET_ADD_BENEFICIARY',
  ADD_BENEFICIARY = 'ADD_BENEFICIARY',
}

/**
 * Maps TransferJourney enum to API constant string representation
 */
export const getTransferJourneyConstant = (
  journey: TransferJourney | string,
): string => {
  const mapping: Record<string, string> = {
    [TransferJourney.ESTIMATOR]: 'estimator',
    [TransferJourney.TRANSFER]: 'transfer',
    [TransferJourney.GLOBAL_WALLET_TRANSFER]: 'global_wallet_transfer',
    [TransferJourney.GLOBAL_WALLET_ADD_BENEFICIARY]: 'global_wallet_add_beneficiary',
  };
  return mapping[journey] || String(journey);
};

/**
 * Transaction request types
 */
export enum TransactionRequestType {
  NEW_TRANSFER = 'NEW_TRANSFER',
  REPEAT_TRANSFER = 'REPEAT_TRANSFER',
  PAYMENT = 'PAYMENT',
  RIA_CASH = 'RIA_CASH',
  PAY_MONEY_GRAM = 'PAY_MONEY_GRAM',
  TRANSFAST_TRANSFER = 'TRANSFAST_TRANSFER',
  PAY_TRANSFAST = 'PAY_TRANSFAST',
  WU_CASH_TRANSFER = 'WU_CASH_TRANSFER',
  WU_ACCOUNT_DEPOSIT = 'WU_ACCOUNT_DEPOSIT',
  WU_WALLET_TRANSFER = 'WU_WALLET_TRANSFER',
}

/**
 * Maps DeliveryOption enum to API constant string representation
 * Some APIs expect different string values than the enum names
 */
export const getDeliveryOptionConstant = (
  option: DeliveryOption | string,
): string => {
  const mapping: Record<string, string> = {
    [DeliveryOption.BANK_DEPOSIT]: 'bank_deposit',
    [DeliveryOption.CASH_PICKUP]: 'cash_pickup',
    [DeliveryOption.WALLET_TRANSFER]: 'wallet_transfer',
    [DeliveryOption.WILL_CALL]: 'will_call',
    [DeliveryOption.DIRECT_TO_ACCT]: 'direct_to_acct',
  };
  return mapping[option] || String(option);
};

/**
 * Maps TransferOption enum to API constant string representation
 */
export const getTransferOptionConstant = (
  option: TransferOption | string,
): string => {
  const mapping: Record<string, string> = {
    [TransferOption.TRANSFAST]: 'transfast',
    [TransferOption.H2H]: 'h2h',
    [TransferOption.MONEYGRAM]: 'moneygram',
    [TransferOption.RIA]: 'ria',
    [TransferOption.WU]: 'wu',
  };
  return mapping[option] || String(option);
};

/**
 * Maps TransactionRequestType enum to API constant string representation
 */
export const getTransactionRequestType = (
  type: TransactionRequestType | string,
): string => {
  const mapping: Record<string, string> = {
    [TransactionRequestType.NEW_TRANSFER]: 'new_transfer',
    [TransactionRequestType.REPEAT_TRANSFER]: 'repeat_transfer',
    [TransactionRequestType.PAYMENT]: 'payment',
  };
  return mapping[type] || String(type);
};

/**
 * Maps Currency enum to API constant string representation
 */
export const getCurrencyConstant = (currency: Currency | string): string => {
  const mapping: Record<string, string> = {
    [Currency.SAR]: 'SAR',
    [Currency.USD]: 'USD',
  };
  return mapping[currency] || String(currency);
};

/**
 * Maps OTPPurpose enum to API constant string representation
 * Returns the OTP generation purpose code
 */
export const getOTPPurposeConstant = (purpose: OTPPurpose | string): string => {
  const mapping: Record<string, string> = {
    [OTPPurpose.H2H_TRANSFER]: '027',
    [OTPPurpose.INTERNATIONAL_BENEFICIARY_TRANSFER]: '013',
  };
  return mapping[purpose] || String(purpose);
};

/**
 * Gets the transaction request type for MoneyGram transfers
 */
export const getMoneyGramTransactionRequestType = (): string => {
  return TransactionRequestType.PAY_MONEY_GRAM;
};


/**
 * Gets the transaction request type for Western Union transfers
 * Maps delivery option to the correct WU transaction type
 */
export const getWUTransactionRequestType = (
  deliveryOption?: string,
): string => {
  const normalizedOption = String(deliveryOption || '').toUpperCase();

  if (
    normalizedOption === 'BANK_DEPOSIT' ||
    normalizedOption === DeliveryOption.BANK_DEPOSIT
  ) {
    return TransactionRequestType.WU_ACCOUNT_DEPOSIT;
  }
  if (
    normalizedOption === 'CASH_PICKUP' ||
    normalizedOption === DeliveryOption.CASH_PICKUP ||
    normalizedOption === 'WILL_CALL' ||
    normalizedOption === DeliveryOption.WILL_CALL
  ) {
    return TransactionRequestType.WU_CASH_TRANSFER;
  }
  if (
    normalizedOption === 'WALLET_TRANSFER' ||
    normalizedOption === 'MOBILE_WALLET' ||
    normalizedOption === DeliveryOption.WALLET_TRANSFER ||
    normalizedOption === DeliveryOption.DIRECT_TO_ACCT
  ) {
    return TransactionRequestType.WU_WALLET_TRANSFER;
  }

  // Default fallback
  return TransactionRequestType.WU_CASH_TRANSFER;
};
