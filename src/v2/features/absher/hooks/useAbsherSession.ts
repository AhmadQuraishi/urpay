import {useCallback, useEffect, useRef, useState} from 'react';
import {
  MAX_RETRY_ATTEMPTS,
  RETRY_COOLDOWN_SECONDS,
  RETRY_ENABLE_AFTER_SECONDS,
  SESSION_DURATION_SECONDS,
} from '../constants';

type AbsherSessionState = {
  remainingSeconds: number;
  canTryAgain: boolean;
  retryAttemptsUsed: number;
  sessionExpired: boolean;
};

type UseAbsherSessionReturn = {
  state: AbsherSessionState;
  onTryAgain: () => void;
  resetSession: () => void;
};

const initialState: AbsherSessionState = {
  remainingSeconds: SESSION_DURATION_SECONDS,
  canTryAgain: false,
  retryAttemptsUsed: 0,
  sessionExpired: false,
};

export function useAbsherSession(): UseAbsherSessionReturn {
  const [state, setState] = useState<AbsherSessionState>(initialState);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cooldownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const inCooldownRef = useRef(false);

  const clearTimers = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (cooldownTimeoutRef.current !== null) {
      clearTimeout(cooldownTimeoutRef.current);
      cooldownTimeoutRef.current = null;
    }
  }, []);

  const startInterval = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setState((prev) => {
        if (prev.sessionExpired) {
          return prev;
        }

        const next = prev.remainingSeconds - 1;

        if (next <= 0) {
          if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          return {
            ...prev,
            remainingSeconds: 0,
            canTryAgain: false,
            sessionExpired: true,
          };
        }

        const elapsed = SESSION_DURATION_SECONDS - next;
        const enableWindow = elapsed >= RETRY_ENABLE_AFTER_SECONDS;
        const canTryAgain =
          enableWindow &&
          !inCooldownRef.current &&
          prev.retryAttemptsUsed < MAX_RETRY_ATTEMPTS;

        return {
          ...prev,
          remainingSeconds: next,
          canTryAgain,
        };
      });
    }, 1000);
  }, []);

  useEffect(() => {
    startInterval();
    return () => {
      clearTimers();
    };
  }, [clearTimers, startInterval]);

  const onTryAgain = useCallback(() => {
    setState((prev) => ({
      ...prev,
      retryAttemptsUsed: prev.retryAttemptsUsed + 1,
      canTryAgain: false,
    }));

    inCooldownRef.current = true;

    if (cooldownTimeoutRef.current !== null) {
      clearTimeout(cooldownTimeoutRef.current);
    }

    cooldownTimeoutRef.current = setTimeout(() => {
      inCooldownRef.current = false;
      cooldownTimeoutRef.current = null;

      setState((prev) => {
        const elapsed = SESSION_DURATION_SECONDS - prev.remainingSeconds;
        const enableWindow = elapsed >= RETRY_ENABLE_AFTER_SECONDS;
        const canTryAgain =
          enableWindow &&
          prev.retryAttemptsUsed < MAX_RETRY_ATTEMPTS &&
          !prev.sessionExpired;

        return {
          ...prev,
          canTryAgain,
        };
      });
    }, RETRY_COOLDOWN_SECONDS * 1000);
  }, []);

  const resetSession = useCallback(() => {
    clearTimers();
    inCooldownRef.current = false;
    setState(initialState);
    setTimeout(() => {
      startInterval();
    }, 0);
  }, [clearTimers, startInterval]);

  return {state, onTryAgain, resetSession};
}
