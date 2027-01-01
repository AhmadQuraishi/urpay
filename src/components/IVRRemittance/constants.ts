import type {IVRRemittanceConfirmBeneficiaryRequest} from './type';

/** Countdown length shown to the user while waiting for IVR (same default as wallet W2W IVR). */
export const DEFAULT_COUNTDOWN_MINUTES = 3;

/** Poll interval while the IVR screen is focused (same as international wallet IVR). */
export const IVR_STATUS_POLL_INTERVAL_MS = 5000;

export const LOTTIE_IVR_NAME = 'IVRCALL_ANIMATION' as const;

/** Passed to `onIVRError` when the countdown expires (parent may keep the screen open). */
export const IVR_REMITTANCE_TIMEOUT_ERROR = 'timeout' as const;

/** List / eligibility discriminator (not the same as `ConfirmBeneficiary` API `beneficiaryType`). */
export const BENEFICIARY_LIST_TYPE = {
  LOCAL: 'LOCAL',
  INTERNATIONAL: 'INTERNATIONAL',
} as const;

/**
 * `beneficiaryType` values for `Beneficiaries.ConfirmBeneficiary` (API contract).
 * Align with `IVRRemittanceConfirmBeneficiaryRequest['beneficiaryType']`.
 */
export const CONFIRM_BENEFICIARY_API_TYPE = {
  LOCAL_BENEFICIARY: 'LocalBeneficiary',
  INTERNATIONAL: 'INTERNATIONAL',
  MONEY_GRAM: 'MoneyGram',
} as const;

export function mapBeneficiaryTypeForConfirm(
  beneficiaryType: (typeof BENEFICIARY_LIST_TYPE)[keyof typeof BENEFICIARY_LIST_TYPE],
): IVRRemittanceConfirmBeneficiaryRequest['beneficiaryType'] {
  if (beneficiaryType === BENEFICIARY_LIST_TYPE.LOCAL) {
    return CONFIRM_BENEFICIARY_API_TYPE.LOCAL_BENEFICIARY;
  }
  return CONFIRM_BENEFICIARY_API_TYPE.INTERNATIONAL;
}
