import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import dayjs from 'dayjs';
import { useMMKVNumber, useMMKVString } from 'react-native-mmkv';
import { useDispatch, useSelector } from 'react-redux';

import { SetToast } from 'src/redux/redux.actions';
import API from 'src/api';
import { mmkvStorage } from 'urpay/hooks';
import {
  getPoiNumber,
  getUserPoiNumber,
  getUserUpgradeConsumerRules,
} from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils';

import { MAX_DAILY_ATTEMPTS } from '../../constants';
import { useAbsherAppLaunch } from '../../hooks/useAbsherAppLaunch';
import { useAbsherBackBlock } from '../../hooks/useAbsherBackBlock';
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

  const value = (error as { errorCode?: unknown }).errorCode;
  return typeof value === 'string' ? value : undefined;
};

export const useController = () => {
  const dispatch = useDispatch();
  const navigation =
    useNavigation<NativeStackNavigationProp<AbsherStackParamList>>();
  const { params } =
    useRoute<RouteProp<AbsherStackParamList, 'AbsherConsentScreen'>>();

  const userPOINumber = useSelector(getUserPoiNumber);
  const poiNumber = useSelector(getPoiNumber);
  const { isDigitalIdGracePeriodExpired } = useSelector(
    getUserUpgradeConsumerRules
  );

  const [consentChecked, setConsentChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const isMountedRef = useRef(true);
  const { launchAbsherApp } = useAbsherAppLaunch();

  const { onSuccess, isInRegistration } = params ?? {};

  const [absherDailyAttempts = 0, setAbsherDailyAttempts] = useMMKVNumber(
    Util.Constants.MMKV_KEYS.ABSHER.DAILY_ATTEMPTS,
    mmkvStorage
  );
  const [absherDailyAttemptsDate, setAbsherDailyAttemptsDate] = useMMKVString(
    Util.Constants.MMKV_KEYS.ABSHER.DAILY_ATTEMPTS_DATE,
    mmkvStorage
  );

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const todayString = dayjs().format('YYYY-MM-DD');

  const attemptsToday = useMemo(() => {
    if (absherDailyAttemptsDate === todayString) {
      return absherDailyAttempts ?? 0;
    }
    return 0;
  }, [absherDailyAttempts, absherDailyAttemptsDate, todayString]);

  const isLimitExceeded = attemptsToday >= MAX_DAILY_ATTEMPTS;

  const showGracePeriodWarning =
    !isInRegistration && !isDigitalIdGracePeriodExpired;

  const handleInstallPress = launchAbsherApp;

  const onDone = useCallback(async () => {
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
    navigation.pop(1);
  }, [navigation, onSuccess]);

  const handleNextPress = useCallback(async () => {
    if (!consentChecked || isLimitExceeded || isLoading) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await API.API_Calls.Absher.initiateAbsherDigitalCard({
        poiNumber: userPOINumber || poiNumber,
      });

      if (response?.withError) {
        throw response;
      }

      setAbsherDailyAttempts(attemptsToday + 1);
      setAbsherDailyAttemptsDate(todayString);

      navigation.navigate('AbsherVerificationScreen', {
        transactionId: response?.body?.transactionId,
        onSuccess,
        isInRegistration,
      });
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(getErrorCode(e), e), 'danger'));
    } finally {
      setIsLoading(false);
    }
  }, [
    attemptsToday,
    consentChecked,
    dispatch,
    isInRegistration,
    isLimitExceeded,
    isLoading,
    navigation,
    onSuccess,
    poiNumber,
    setAbsherDailyAttempts,
    setAbsherDailyAttemptsDate,
    todayString,
    userPOINumber,
  ]);

  useAbsherBackBlock();

  return {
    isInRegistration,
    consentChecked,
    setConsentChecked,
    loading,
    isLoading,
    handleInstallPress,
    onDone,
    handleNextPress,
    isLimitExceeded,
    showGracePeriodWarning,
    isDigitalIdGracePeriodExpired,
  };
};
