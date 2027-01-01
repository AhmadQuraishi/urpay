import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppState} from 'react-native';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import {SetToast} from 'src/redux/redux.actions';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {getUserUpgradeConsumerRules} from 'urpay/redux/redux.selectors';

import {useAbsherAppLaunch} from '../../hooks/useAbsherAppLaunch';
import {useAbsherBackBlock} from '../../hooks/useAbsherBackBlock';
import {useAbsherSession} from '../../hooks/useAbsherSession';
import type {
  AbsherConsentRouteParams,
  AbsherVerificationRouteParams,
} from '../../types';

type AbsherStackParamList = {
  AbsherConsentScreen: AbsherConsentRouteParams | undefined;
  AbsherVerificationScreen: AbsherVerificationRouteParams | undefined;
};

const getErrorCode = (error: unknown): string | undefined => {
  if (typeof error !== 'object' || error === null || !('errorCode' in error)) {
    return undefined;
  }

  const value = (error as {errorCode?: unknown}).errorCode;
  return typeof value === 'string' ? value : undefined;
};

const POLL_INTERVAL_MS = 5000;

export const useController = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation =
    useNavigation<NativeStackNavigationProp<AbsherStackParamList>>();
  const {params} =
    useRoute<RouteProp<AbsherStackParamList, 'AbsherVerificationScreen'>>();

  const {isDigitalIdGracePeriodExpired} = useSelector(
    getUserUpgradeConsumerRules
  );
  const {transactionId, onSuccess, isInRegistration} = params ?? {};

  const {state, onTryAgain} = useAbsherSession();
  const {remainingSeconds, canTryAgain} = state;
  const {launchAbsherApp} = useAbsherAppLaunch();

  const [loading, setLoading] = useState(false);
  const [allowRefresh, setAllowRefresh] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const isMountedRef = useRef(true);

  const pollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isPollingActiveRef = useRef(true);
  const isPollInFlightRef = useRef(false);
  const appStateRef = useRef(AppState.currentState);

  useAbsherBackBlock();

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const formattedTime = useMemo(() => {
    const mins = Math.floor(remainingSeconds / 60)
      .toString()
      .padStart(2, '0');
    const secs = (remainingSeconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  }, [remainingSeconds]);

  const stopPolling = useCallback(() => {
    isPollingActiveRef.current = false;
    if (pollIntervalRef.current !== null) {
      clearInterval(pollIntervalRef.current);
      pollIntervalRef.current = null;
    }
  }, []);

  const onDone = useCallback(async () => {
    navigation.pop(2);
    if (typeof onSuccess !== 'function') {
      return;
    }

    setLoading(true);
    try {
      await onSuccess(true);
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, [navigation, onSuccess]);

  const pollStatus = useCallback(async () => {
    if (
      !transactionId ||
      appStateRef.current !== 'active' ||
      !isPollingActiveRef.current ||
      isPollInFlightRef.current
    ) {
      return;
    }

    isPollInFlightRef.current = true;
    try {
      const response = await API.API_Calls.Absher.retrieveAbsherDigitalCard({
        transactionId: String(transactionId),
      });

      if (!isPollingActiveRef.current) {
        return;
      }

      if (response?.withError) {
        throw response;
      }

      const {notificationStatus, allowRefresh: refreshAllowed} =
        response?.body ?? {};

      if (!refreshAllowed) {
        setAllowRefresh(false);
      }

      if (notificationStatus === 'ACCEPTED') {
        stopPolling();
        await new Promise((resolve) => setTimeout(resolve, 1000));
        dispatch(SetToast(t('LoginReg.AbsherC.SccessMsg'), 'success'));
        if (typeof onSuccess === 'function') {
          await onDone();
        } else {
          await Util.SharedProcess.getUpgradeConsumerRules();
          navigation.pop(2);
        }
      } else if (
        notificationStatus === 'REJECTED' ||
        notificationStatus === 'EXPIRED'
      ) {
        stopPolling();
        dispatch(
          SetToast(
            t(
              notificationStatus === 'REJECTED'
                ? 'LoginReg.AbsherT.ErrorMsg1'
                : 'LoginReg.AbsherT.ErrorMsg'
            ),
            'danger'
          )
        );
        navigation.goBack();
      }
    } catch (e: unknown) {
      if (!isPollingActiveRef.current) {
        return;
      }
      dispatch(SetToast(API.getErrorMessage(getErrorCode(e), e), 'danger'));
      stopPolling();
      navigation.goBack();
    } finally {
      isPollInFlightRef.current = false;
    }
  }, [dispatch, navigation, onDone, onSuccess, stopPolling, t, transactionId]);

  useEffect(() => {
    isPollingActiveRef.current = true;
    pollIntervalRef.current = setInterval(pollStatus, POLL_INTERVAL_MS);
    return () => {
      stopPolling();
      isPollInFlightRef.current = false;
    };
  }, [pollStatus, stopPolling]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      appStateRef.current = nextAppState;

      if (nextAppState !== 'active') {
        stopPolling();
        return;
      }

      if (pollIntervalRef.current !== null) {
        return;
      }

      isPollingActiveRef.current = true;
      pollStatus();
      pollIntervalRef.current = setInterval(pollStatus, POLL_INTERVAL_MS);
    });

    return () => subscription.remove();
  }, [pollStatus, stopPolling]);

  const handleOpenAbsherApp = launchAbsherApp;

  const handleTryAgain = useCallback(async () => {
    if (!transactionId || isRefreshing) {
      return;
    }

    setIsRefreshing(true);
    try {
      const response = await API.API_Calls.Absher.refreshAbsherDigitalCard({
        transactionId: String(transactionId),
      });
      if (response?.withError) {
        throw response;
      }
      onTryAgain();
    } catch (e: unknown) {
      dispatch(SetToast(API.getErrorMessage(getErrorCode(e), e), 'danger'));
    } finally {
      setIsRefreshing(false);
    }
  }, [dispatch, isRefreshing, onTryAgain, transactionId]);

  const isTryAgainDisabled = !canTryAgain || !allowRefresh || isRefreshing;
  const showGracePeriodWarning =
    !isInRegistration && !isDigitalIdGracePeriodExpired;

  return {
    loading,
    onDone,
    formattedTime,
    handleOpenAbsherApp,
    handleTryAgain,
    isRefreshing,
    isTryAgainDisabled,
    showGracePeriodWarning,
  };
};
