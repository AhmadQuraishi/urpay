//@flow
import {useRoute} from '@react-navigation/native';
import * as React from 'react';
import {useDispatch} from 'react-redux';
import {FIREBASE_REGISTRATION_FLOW} from 'src/firebase/constant';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import API from 'urpay/api';
import {setIsPrivacyConsent, SetToast} from 'urpay/redux/redux.actions';
import {crashlyticsRecordError, Util} from 'urpay/utils';
import {useAuthController} from './useAuthController';
import AsyncStorage from '@react-native-async-storage/async-storage';
export const useSuccessController = () => {
  const dispatch = useDispatch();
  const route = useRoute();
  const [loading, setLoading] = React.useState(false);
  const isBulkUser = React.useMemo(() => Util.Functions.isBulkUser(), []);
  const [isFastonboardingUser, setIsFastonboardingUser] = React.useState(false);

  const {navigationAction} = useAuthController();

  // Get the parameter to determine if coming from dormant/expired KYC
  const isFromDormantOrExpiredKYC =
    route.params?.isFromDormantOrExpiredKYC || false;

  React.useEffect(() => {
    analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
      steps: FIREBASE_REGISTRATION_FLOW.STEPS.SUCCESS_VIEW,
    });
  }, []);

  React.useEffect(() => {
    const checkIfFastonboarding = async () => {
      const isFastOnboarding =
        (await AsyncStorage.getItem(
          Util.Constants.ASYNC_STORAGE_KEYS.ONBOARDING_SOURCE
        )) === Util.Constants.ONBOARDING_CONSTANTS.FAST_ONBOARDING;

      setIsFastonboardingUser(isFastOnboarding || isBulkUser);
    };

    checkIfFastonboarding();
  }, [isBulkUser]);

  const buttonAction = async () => {
    try {
      setLoading(true);

      await dispatch(setIsPrivacyConsent(true));
      await navigationAction();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
      crashlyticsRecordError(e, FIREBASE_REGISTRATION_FLOW.STEPS.SUCCESS_NEXT);
    } finally {
      setTimeout(() => setLoading(false), 500);
    }
  };

  return {
    loading,
    buttonAction,
    isFromDormantOrExpiredKYC,
  };
};
