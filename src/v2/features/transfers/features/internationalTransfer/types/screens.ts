/**
 * Screen names and navigation types
 */

/**
 * International Transfer Screen Names
 */
export enum InternationalTransferScreenNames {
  // Price Estimator screens
  SELECT_COUNTRY = 'SelectCountry',
  DELIVERY_OPTION = 'DeliveryOption',
  CURRENCY = 'Currency',
  SELECT_BENEFICIARY = 'SelectBeneficiary',

  // Shared screens
  ENTER_AMOUNT = 'EnterAmount',
  TRANSFER_FEE = 'TransferFee', // Shows MTOs with estimates, also acts as result in estimator mode
  PURPOSE_OF_TRANSFER = 'PurposeOfTransfer',
  HIGH_RISK_COUNTRY = 'HighRiskCountry',
  MISSING_BENEFICIARY_DETAILS = 'MissingBeneficiaryDetails',
  CONFIRMATION = 'Confirmation',
  OTP = 'OTP',
  SUCCESS = 'Success',
  TERMS_AND_CONDITIONS = 'TermsAndConditions',
}
