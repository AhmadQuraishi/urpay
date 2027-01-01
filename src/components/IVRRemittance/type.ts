import type {Dispatch, MutableRefObject, SetStateAction} from 'react';
import type {Moment} from 'moment';

/** Theme fields used by IVRRemittance styles (subset of `AppStylesV2`). */
export type IVRRemittanceAppStyles = {
  background_default: string;
  content_paragraph: string;
  content_heading: string;
};

export type IVRRemittanceIvrStatusPayload = {
  statusCode: string;
  transactionReferenceId?: string;
};

/** API `errorCode`, IVR `statusCode`, or `'timeout'` when the countdown ends. */
export type IVRRemittanceOnErrorArg = string | undefined;

export type IVRRemittanceStatusCallbacks = {
  onIVRError: (errorCode?: string) => void;
  onIVRSuccess?: (payload: IVRRemittanceIvrStatusPayload) => void;
  onIVRReject?: (payload: IVRRemittanceIvrStatusPayload) => void;
};

/** Internal: countdown tick context (`useController` helpers). */
export type IVRRemittanceCountdownTickContext = {
  end: Moment;
  intervalRef: MutableRefObject<ReturnType<typeof setInterval> | null>;
  expiredRef: MutableRefObject<boolean>;
  setCounter: Dispatch<SetStateAction<string>>;
  onIVRError: (errorCode?: string) => void;
  /** Clears recall lock when the countdown reaches `00:00`. */
  onRetryCooldownEnd?: () => void;
};

/** Parent-built body for `Beneficiaries.ConfirmBeneficiary`. */
export type IVRRemittanceConfirmBeneficiaryRequest = {
  customerMobileNumber: string;
  beneficiaryID: string;
  beneficiaryAccount?: string;
  beneficiaryType: 'LocalBeneficiary' | 'INTERNATIONAL' | 'MoneyGram';
  beneficiaryName: string;
};

/** Mapped shape from `Beneficiaries.ConfirmBeneficiary` (top-level + body). */
export type IVRRemittanceConfirmBeneficiaryResponse = {
  requestId?: string;
  body?: {requestId?: string} | null;
};

export type UseIVRRemittanceControllerParams = {
  /** Body for `ConfirmBeneficiary` — used when the user taps recall (retry) only. */
  confirmBeneficiary?: IVRRemittanceConfirmBeneficiaryRequest;
  /**
   * Activate: from `useIVRAttemptEligibility`. Create: from `createBeneficiary` response.
   * Recall replaces this with `ConfirmBeneficiary` `requestId`.
   * When set on mount, `getIVRCallStatus` polling starts (no `ConfirmBeneficiary` on mount).
   */
  requestId?: string;
  ivrStatusCallbacks: IVRRemittanceStatusCallbacks;
  countdownDurationMinutes?: number;
};

export type IVRRemittanceProps = UseIVRRemittanceControllerParams & {
  title: string;
  subtitle: string;
  hint?: string;
  retryButtonLabel?: string;
  onCancel: () => void;
};
