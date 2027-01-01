/**
 * Service-level types for transfer services and adapters
 */

export interface IRequiredFieldsParams {
  countryCode: string;
  currencyCode: string;
  deliveryOption: string;
  journeyType?: string;
  /** Bank ID (optional, required for H2H bank deposit transfers) */
  bankId?: string;
}

export interface IBeneficiaryDetails {
  moneyTransferOperators?: Record<string, any>;
  
  // Legacy nested structure (for backward compatibility)
  beneficiary?: {
    partyId?: string;
    userId?: string;
    isLocal?: boolean;
    status?: string;
    accountHolderName?: string;
    nickName?: string;
    mobile?: string;
    countryCode?: string;
    firstName?: string;
    lastName?: string;
    fatherName?: string;
    grandFatherName?: string;
    identity?: Record<string, any>;
    receiverCurrency?: string;
    relationship?: string;
    citizenship?: string;
    receiverPhoneCountryCode?: string;
    deliveryOption?: string;
  };
  
  // Allow any additional properties
  [key: string]: any;
}
