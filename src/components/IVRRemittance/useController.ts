import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import type {MutableRefObject} from 'react';
import {useFocusEffect} from '@react-navigation/core';
import moment, {type Moment} from 'moment';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import {ERROR_CODES} from 'src/constants/errorCodes';
import {
  DEFAULT_COUNTDOWN_MINUTES,
  IVR_REMITTANCE_TIMEOUT_ERROR,
  IVR_STATUS_POLL_INTERVAL_MS,
} from './constants';
import type {
  IVRRemittanceConfirmBeneficiaryResponse,
  IVRRemittanceCountdownTickContext,
  UseIVRRemittanceControllerParams,
} from './type';

const IVR_CALL_STATUSES = Util.Constants.IVR_CALL_STATUSES;

function formatCountdownRemaining(end: Moment): string {
  const diffMs = end.diff(moment());
  if (diffMs <= 0) {
    return '00:00';
  }
  const duration = moment.duration(diffMs);
  return `${String(duration.minutes()).padStart(2, '0')}:${String(duration.seconds()).padStart(2, '0')}`;
}

// ---------------------------------------------------------------------------
// Countdown helpers (UI timer only — not IVR polling)
// ---------------------------------------------------------------------------

function clearCountdownInterval(
  intervalRef: MutableRefObject<ReturnType<typeof setInterval> | null>
): void {
  if (intervalRef.current) {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }
}

function runCountdownTick(
  ctx: IVRRemittanceCountdownTickContext,
  stopPolling: () => void
): void {
  const now = moment();
  const diffMs = ctx.end.diff(now);
  const duration = moment.duration(diffMs);
  const seconds = `${duration.seconds()}`;
  const minutes = `${duration.minutes()}`;
  ctx.setCounter(`${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`);

  if (diffMs <= 0) {
    clearCountdownInterval(ctx.intervalRef);
    ctx.setCounter('00:00');
    ctx.onRetryCooldownEnd?.();
    if (!ctx.expiredRef.current) {
      ctx.expiredRef.current = true;
      stopPolling();
    }
  }
}

function subscribeCountdownInterval(
  ctx: IVRRemittanceCountdownTickContext,
  stopPolling: () => void
): void {
  ctx.intervalRef.current = setInterval(
    () => runCountdownTick(ctx, stopPolling),
    1000
  );
}

/**
 * IVR remittance controller.
 *
 * Flow:
 *  1. Mount  — countdown only; poll when `requestId` is provided (already confirmed upstream).
 *  2. Create — `requestId` from create API on mount; recall → `ConfirmBeneficiary` → new id → poll.
 *  3. Poll   — `getIVRCallStatus` every 5s after `requestId` is available.
 */
export const useIVRRemittanceController = ({
  confirmBeneficiary,
  requestId,
  ivrStatusCallbacks,
  countdownDurationMinutes = Util.RemoteConfig.getIVRTimeInMins(),
}: UseIVRRemittanceControllerParams) => {
  const {onIVRError, onIVRSuccess, onIVRReject} = ivrStatusCallbacks;

  const {t} = useTranslation();
  const dispatch = useDispatch();

  // --- State ---
  const [counter, setCounter] = useState('00:00');
  const [confirmLoading, setConfirmLoading] = useState(false);
  /** Locked from recall tap until countdown shows `00:00`. */
  const [isRetryCooldown, setIsRetryCooldown] = useState(false);
  /** `requestId` from prop (activate) or recall `ConfirmBeneficiary`. */
  const [ivrRequestId, setIvrRequestId] = useState<string | undefined>(
    requestId
  );
  /** `true` when `requestId` is available (prop or after recall confirm). */
  const [confirmSucceeded, setConfirmSucceeded] = useState(Boolean(requestId));

  // --- Refs (intervals) ---
  const countdownIntervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null
  );
  const countdownExpiredRef = useRef(false);
  const pollingActiveRef = useRef(false);
  const pollingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null
  );
  const beginCountdownSessionRef = useRef<() => () => void>(() => () => {});

  // --- Shared helpers ---
  const stopPolling = useCallback(() => {
    pollingActiveRef.current = false;
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  }, []);

  const showToast = useCallback(
    (message: string) => {
      dispatch(SetToast(message, 'danger'));
    },
    [dispatch]
  );

  // -------------------------------------------------------------------------
  // Handlers (useCallback) — defined before lifecycle effects below
  // -------------------------------------------------------------------------

  // Step 1 — Confirm API (`ConfirmBeneficiary`)
  const runConfirmBeneficiary = useCallback(async () => {
    if (!confirmBeneficiary) {
      return;
    }

    setConfirmLoading(true);
    setConfirmSucceeded(false);
    try {
      const response = await API.API_Calls.Beneficiaries.ConfirmBeneficiary(
        confirmBeneficiary as never
      );

      const applyConfirmResponse = (
        confirmResponse: IVRRemittanceConfirmBeneficiaryResponse
      ) => {
        setIvrRequestId(
          (prev) =>
            confirmResponse.requestId ?? confirmResponse.body?.requestId ?? prev
        );
        setConfirmSucceeded(true);
      };

      if (response.withError === true) {
        if (response.errorCode === ERROR_CODES.IVR_COUNTDOWN_NOT_FINISHED) {
          applyConfirmResponse(response);
          return;
        }
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        onIVRError(response?.errorCode);
        return;
      }

      applyConfirmResponse(response);
    } catch (e: unknown) {
      const err = e as {
        errorCode?: string;
      } & IVRRemittanceConfirmBeneficiaryResponse;
      if (err?.errorCode === ERROR_CODES.IVR_COUNTDOWN_NOT_FINISHED) {
        setIvrRequestId((prev) => err.requestId ?? err.body?.requestId ?? prev);
        setConfirmSucceeded(true);
        return;
      }
      dispatch(
        SetToast(
          API.getErrorMessage(err?.errorCode ?? undefined, e as never),
          'danger'
        )
      );
      onIVRError(err?.errorCode);
    } finally {
      setConfirmLoading(false);
    }
  }, [confirmBeneficiary, dispatch, onIVRError]);

  const stopIvr = useCallback(
    (message: string) => {
      stopPolling();
      clearCountdownInterval(countdownIntervalRef);
      setCounter('00:00');
      setIsRetryCooldown(false);
      showToast(message);
    },
    [stopPolling, showToast]
  );

  // Step 2 — IVR status API (`getIVRCallStatus`)
  const checkIVRStatus = useCallback(async () => {
    if (!ivrRequestId || !pollingActiveRef.current) {
      return;
    }

    try {
      const response = await API.API_Calls.Transfers.getIVRCallStatus({
        requestId: ivrRequestId,
      });

      if (!pollingActiveRef.current) {
        return;
      }

      const statusCode = response?.statusCode;
      if (statusCode === IVR_CALL_STATUSES.PENDING_IVR_RESPONSE) {
        return;
      }

      const statusPayload = (code: string) => ({
        statusCode: code,
        transactionReferenceId: response?.transactionReferenceId,
      });

      switch (statusCode) {
        case IVR_CALL_STATUSES.TRANSACTION_SUCCEEDED:
        case IVR_CALL_STATUSES.ACCEPTED_AND_PENDING_TRANSACTION_CONFIRMATION:
          onIVRSuccess?.(statusPayload(String(statusCode)));
          break;
        case IVR_CALL_STATUSES.IVR_REJECTED:
          if (onIVRReject) {
            onIVRReject(statusPayload(String(statusCode)));
          }
          break;
        default:
          stopIvr(t(`IVR.Transfer.${String(statusCode ?? '')}`));
          break;
      }
    } catch (e: unknown) {
      if (!pollingActiveRef.current) {
        return;
      }
      const err = e as {errorCode?: string};
      if (err?.errorCode === ERROR_CODES.IVR_STILL_PENDING) {
        return;
      }
      stopIvr(API.getErrorMessage(err.errorCode, e as any).message);
    }
  }, [onIVRReject, onIVRSuccess, ivrRequestId, stopIvr, t]);

  // Step 3 — Countdown UI timer
  const releaseRetryCooldown = useCallback(() => {
    setIsRetryCooldown(false);
  }, []);

  const beginCountdownSession = useCallback((): (() => void) => {
    countdownExpiredRef.current = false;
    clearCountdownInterval(countdownIntervalRef);

    const end = moment().add(countdownDurationMinutes, 'minutes');
    setCounter(formatCountdownRemaining(end));

    const tickCtx: IVRRemittanceCountdownTickContext = {
      end,
      intervalRef: countdownIntervalRef,
      expiredRef: countdownExpiredRef,
      setCounter,
      onIVRError,
      onRetryCooldownEnd: releaseRetryCooldown,
    };

    runCountdownTick(tickCtx, stopPolling);
    subscribeCountdownInterval(tickCtx, stopPolling);

    return () => clearCountdownInterval(countdownIntervalRef);
  }, [countdownDurationMinutes, onIVRError, releaseRetryCooldown, stopPolling]);

  beginCountdownSessionRef.current = beginCountdownSession;

  // Step 4 — Unmount cleanup
  const unmountCleanup = useCallback(() => {
    pollingActiveRef.current = false;
    stopPolling();
    clearCountdownInterval(countdownIntervalRef);
  }, [stopPolling]);

  // Recall button — only place that calls `ConfirmBeneficiary`
  const handleRetry = useCallback(async () => {
    if (isRetryCooldown || confirmLoading || counter !== '00:00') {
      return;
    }
    setIsRetryCooldown(true);
    beginCountdownSession();
    await runConfirmBeneficiary();
  }, [
    beginCountdownSession,
    confirmLoading,
    counter,
    isRetryCooldown,
    runConfirmBeneficiary,
  ]);

  // -------------------------------------------------------------------------
  // Lifecycle — useEffect + useFocusEffect (all side effects registered here)
  // -------------------------------------------------------------------------

  // Mount: countdown only — no confirm; sync polling when `requestId` prop is set
  useEffect(() => {
    beginCountdownSessionRef.current();
    if (requestId) {
      setIvrRequestId(requestId);
      setConfirmSucceeded(true);
    }
    return unmountCleanup;
  }, [requestId, unmountCleanup]);

  // Step 2: poll IVR status while focused — only after confirm succeeds
  useFocusEffect(
    useCallback(() => {
      if (!ivrRequestId || !confirmSucceeded || confirmLoading) {
        return () => {};
      }

      pollingActiveRef.current = true;
      checkIVRStatus().catch(() => undefined);

      const interval = setInterval(() => {
        checkIVRStatus().catch(() => undefined);
      }, IVR_STATUS_POLL_INTERVAL_MS);
      pollingIntervalRef.current = interval;

      return () => {
        pollingActiveRef.current = false;
        clearInterval(interval);
        pollingIntervalRef.current = null;
      };
    }, [checkIVRStatus, confirmLoading, confirmSucceeded, ivrRequestId])
  );

  // -------------------------------------------------------------------------
  // Return
  // -------------------------------------------------------------------------

  const hasRetry = useMemo(
    () => Boolean(confirmBeneficiary),
    [confirmBeneficiary]
  );

  const isRetryDisabled = useMemo(
    () => isRetryCooldown || counter !== '00:00' || confirmLoading,
    [confirmLoading, counter, isRetryCooldown]
  );

  return useMemo(
    () => ({
      counter,
      retryLoading: confirmLoading,
      handleRetry,
      hasRetry,
      isRetryDisabled,
    }),
    [confirmLoading, counter, handleRetry, hasRetry, isRetryDisabled]
  );
};
