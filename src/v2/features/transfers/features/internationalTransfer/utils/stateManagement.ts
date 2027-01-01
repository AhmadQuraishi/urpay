/**
 * Utility functions for state management
 */

import {IInternationalTransferStates, TransferJourneyMode} from '../types';
import {ISelectedMTO} from '../types/context';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';
import type {IWallet} from '../../beneficiaries/types';

export type InternationalTransferRouteParams = {
  // Journey mode (prefer journeyMode; mode is legacy)
  journeyMode?: TransferJourneyMode;

  // Beneficiary
  beneficiaryId?: string;
  beneficiaryDetails?: IInternationalTransferStates['beneficiaryDetails'];
  refreshBeneficiaries?: () => void;
  globalWallet?: IWallet;
  walletName?: string;

  // Transfer options
  receiverCountry?: IInternationalTransferStates['receiverCountry'];
  receiverCurrency?: {currencyIso3Code: string};
  deliveryOption?: string;
  includeFeesAndVatOnSender?: boolean;

  // Selected MTO
  selectedMtoId?: string;
  mto?: string; // legacy alias
  selectedMTO?: ISelectedMTO;

  // Re-transfer (legacy / deep-link)
  reTransferDetails?: {
    amount?: number;
    convertedAmount?: number;
    fromSAR?: boolean;
    exchangeRate?: number | string;
    deliveryOption?: string;
    MTO?: string;
    [key: string]: unknown;
  };
};

/**
 * Build initial states from route params
 */
export function buildInitialStates(
  params: InternationalTransferRouteParams = {}
): IInternationalTransferStates {
  const reTransferDetails = params.reTransferDetails;
  const selectedMTO = params.selectedMTO;
  const beneficiaryDetails = params.beneficiaryDetails;
  const journeyMode = params.journeyMode;

  // Always set receiverCountry, receiverCurrency, deliveryOption, mto
  // Can be set from: params, beneficiaryDetails, or user selections in screens
  const receiverCountryFromParams = params.receiverCountry;
  const receiverCurrencyFromParams = params.receiverCurrency;
  const deliveryOptionFromParams = params.deliveryOption;
  const selectedMtoIdFromParams =
    params.selectedMtoId || params.mto || reTransferDetails?.MTO;
  const selectedMtoId =
    typeof selectedMtoIdFromParams === 'string'
      ? mtoFactory.normalizeMtoId(selectedMtoIdFromParams)
      : undefined;

  // Build receiverCountry: priority: params > beneficiaryDetails
  const receiverCountry =
    receiverCountryFromParams ||
    (beneficiaryDetails?.countryCode
      ? {
          countryCode: beneficiaryDetails.countryCode,
        }
      : undefined);

  // Build receiverCurrency: priority: params > beneficiaryDetails
  const receiverCurrency =
    receiverCurrencyFromParams ||
    (beneficiaryDetails?.receiverCurrency
      ? {
          currencyIso3Code: beneficiaryDetails.receiverCurrency,
        }
      : undefined);

  // Build deliveryOption: priority: params > beneficiaryDetails > reTransferDetails
  const deliveryOption =
    deliveryOptionFromParams ||
    beneficiaryDetails?.deliveryOption ||
    (reTransferDetails?.deliveryOption as string | undefined);

  return {
    // Journey mode
    journeyMode: journeyMode || TransferJourneyMode.TRANSFER,

    // Always set these fields (can be set from params, beneficiaryDetails, or user selections)
    receiverCountry,
    receiverCurrency,
    deliveryOption,
    selectedMtoId,

    // Beneficiary info
    beneficiaryId: params.beneficiaryId || '',
    beneficiaryDetails,
    refreshBeneficiaries: params.refreshBeneficiaries,
    globalWallet: params.globalWallet,
    walletName: params.walletName,

    // Selected MTO snapshot (if provided via route params / re-transfer)
    selectedMTO,

    // Amount & currency
    amount: (reTransferDetails?.amount as number | undefined)?.toString() || '',
    convertedAmount: reTransferDetails?.convertedAmount as number | undefined,
    fromSAR:
      reTransferDetails?.fromSAR !== undefined
        ? ((reTransferDetails?.fromSAR ?? true) as boolean)
        : true,
    includeFeesAndVatOnSender: (params.includeFeesAndVatOnSender ??
      true) as boolean,

    scrollEnabled: true,

    // Transfer details
    sendAmount: selectedMTO?.sendAmount as number | undefined,
    sendAmountIncludeFeesAndVat: selectedMTO?.sendAmountIncludeFeesAndVat as
      | number
      | undefined,
    receiveAmount: selectedMTO?.receiveAmount as number | undefined,
    receiveAmountIncludeFeesAndVat:
      selectedMTO?.receiveAmountIncludeFeesAndVat as number | undefined,
    exchangeRate: reTransferDetails?.exchangeRate
      ? typeof reTransferDetails?.exchangeRate === 'number'
        ? reTransferDetails.exchangeRate
        : parseFloat(String(reTransferDetails.exchangeRate)) || undefined
      : undefined,
  };
}

/**
 * Build reset state for TransferFee screen
 */
export function buildTransferFeeResetState(
  fromSAR: boolean
): Partial<IInternationalTransferStates> {
  return {
    // Transfer option selection
    selectedMtoId: undefined,

    // Calculated amounts
    sendAmount: undefined,
    sendAmountIncludeFeesAndVat: undefined,
    receiveAmount: undefined,
    receiveAmountIncludeFeesAndVat: undefined,

    // Exchange rate
    exchangeRate: undefined,

    // Purpose of transfer (reset when MTO changes)
    purposeOfTransfer: undefined,

    // Include fees toggle (reset to default: enabled)
    includeFeesAndVatOnSender: true,

    // Agent info
    walletName: undefined,

    // Any other flags
    showFeeChangeModal: false,
  };
}
