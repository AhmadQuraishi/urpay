/**
 * Utility functions for MTO normalization and mapping (UI layer)
 */
import {MTO_STATUS} from '../constants';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';
import {getGlobalWalletDefaultMtoCodeSync} from 'src/v2/features/transfers/utils/globalWallet';
import {IPriceEstimateResult} from 'src/v2/features/transfers/business/types';

export const getMTOIconPath = (transferOption?: string): string => {
  if (!transferOption) return '';

  return (
    mtoFactory.getAdapter(transferOption).getIconPath?.() || transferOption
  );
};

export const getMTOName = (transferOption?: string): string => {
  if (!transferOption) return '';

  return (
    mtoFactory.getAdapter(transferOption).getMTOName?.() || transferOption
  );
};

interface IMTOMeta {
  sendAmount?: number;
  sendAmountIncludeFeesAndVat?: number;
  receiveAmount?: number;
  receiveAmountIncludeFeesAndVat?: number;
  exchangeRate?: string;
  fee?: number;
  vat?: number;
  moreInfoNeeded?: boolean;
  deliveryOption?: string;
}

/**
 * Transform MTO data to MTO object format (UI layer)
 */
export const mapMtoToMTO = (mto: Record<string, unknown>) => {
  // Prefer code fields for IDs; names can be translated and break adapter mapping.
  const rawMtoCode = (mto.MTO || mto.mto || mto.MTOName) as
    | string
    | undefined;
  const name = (mto.MTOName || mto.MTO || mto.mto) as string | undefined;
  const id = mtoFactory.normalizeMtoId(rawMtoCode || '');

  return {
    id,
    name,
    status: MTO_STATUS.LOADING,
    meta: {
      ...mto,
      exchangeRate: mto.exchangeRate ?? mto.rate,
      fee: mto.MTOFees ?? mto.fee,
      vat: mto.vat,
      tags: mto.tags,
      iconName: mto.iconName,
      mainMetadata: (mto.mainMetadata ||
        (mto.serviceDetails as Record<string, unknown>)?.mainMetadata) as
        | Array<Record<string, unknown>>
        | undefined,
      iconPath: getMTOIconPath(name),
      receiveAmount: mto.receiveAmount as number | undefined,
      sendAmount: mto.sendAmount as number | undefined,
      receiveAmountIncludeFeesAndVat: mto.receiveAmountIncludeFeesAndVat as
        | number
        | undefined,
      sendAmountIncludeFeesAndVat: mto.sendAmountIncludeFeesAndVat as
        | number
        | undefined,
    },
  };
};

/**
 * Resolve the MTOs a saved beneficiary is registered with.
 *
 * Read from the beneficiary's `moneyTransferOperators` field, a comma
 * separated list of operator codes (e.g. `"H2H,MoneyGram"`). That list spells
 * operators differently to the MTO list coming from the API (`H2H` vs
 * `hostToHost`, `MoneyGram` vs `moneyGram`), so each entry is normalized
 * through the MTO factory to match the ids produced by
 * `mapMtoData`/`mapMtoToMTO`.
 *
 * Returns `null` when the beneficiary declares no operators, which means
 * "unknown" rather than "none" - callers should not filter in that case so
 * unsaved/new beneficiary flows keep showing the full list.
 */
export const getBeneficiaryMtoIds = (
  beneficiaryDetails?: Record<string, unknown> | null
): Set<string> | null => {
  const operators = beneficiaryDetails?.moneyTransferOperators;

  if (typeof operators !== 'string') {
    return null;
  }

  const normalized = operators
    .split(',')
    .map((operator) => mtoFactory.normalizeMtoId(operator.trim()))
    .filter(Boolean);

  return normalized.length ? new Set(normalized) : null;
};

/**
 * Transform estimate result to meta format (UI layer)
 * Formats estimate data for UI display
 */
export const transformEstimateToMeta = (
  estimateResult: IPriceEstimateResult,
  deliveryOption?: string
): Partial<IMTOMeta> => {
  return {
    sendAmount: estimateResult.sendAmount || 0,
    sendAmountIncludeFeesAndVat:
      estimateResult.sendAmountIncludeFeesAndVat || 0,
    receiveAmount: estimateResult.receiveAmount || 0,
    receiveAmountIncludeFeesAndVat:
      estimateResult.receiveAmountIncludeFeesAndVat || 0,
    exchangeRate: String(estimateResult.exchangeRate || ''),
    fee: estimateResult.fee || 0,
    vat: estimateResult.vat || 0,
    moreInfoNeeded: estimateResult.moreInfoNeeded,
    deliveryOption: estimateResult.deliveryOption || deliveryOption || '',
  };
};
