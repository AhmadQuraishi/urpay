import React, {useMemo} from 'react';
import {useAuthController} from 'src/v2/hooks/useAuthController';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import AppContext from 'urpay/utils/AppContext';
import {crashlyticsRecordError, Util} from 'urpay/utils';
import {useDispatch} from 'react-redux';
import {setIsPrivacyConsent, SetToast} from 'urpay/redux/redux.actions';
import {useRoute} from '@react-navigation/native';
import API from 'urpay/api';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import {FIREBASE_REGISTRATION_FLOW} from 'src/firebase/constant';

export const RegistrationSuccess: React.FC = () => {
  const {navigationAction} = useAuthController();
  const dispatch = useDispatch();
  const route = useRoute();
  const [loading, setLoading] = React.useState(false);

  // Bulk user logic ported from v1: src/features/authentication/registration/useSuccessController.js
  // Bulk users are treated as fast onboarding users
  const isBulkUser = useMemo(() => Util.Functions.isBulkUser(), []);
  const [isFastOnboardingUser, setIsFastOnboardingUser] = React.useState(false);

  const isFromDormantOrExpiredKYC =
    (route.params as any)?.isFromDormantOrExpiredKYC || false;

  React.useEffect(() => {
    analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
      steps: FIREBASE_REGISTRATION_FLOW.STEPS.SUCCESS_VIEW,
    });
  }, []);

  React.useEffect(() => {
    const checkIfFastOnboarding = async () => {
      const isFastOnboarding =
        AppContext.get(
          Util.Constants.ASYNC_STORAGE_KEYS.ONBOARDING_SOURCE,
          true
        ) === Util.Constants.ONBOARDING_CONSTANTS.FAST_ONBOARDING;

      setIsFastOnboardingUser(isFastOnboarding || isBulkUser);
    };

    checkIfFastOnboarding();
  }, [isBulkUser]);

  const onPressDone = async (): Promise<boolean> => {
    try {
      setLoading(true);
      await dispatch(setIsPrivacyConsent(true));
      await navigationAction();

     
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
      crashlyticsRecordError(e, FIREBASE_REGISTRATION_FLOW.STEPS.SUCCESS_NEXT);
    } finally {
      setTimeout(() => setLoading(false), 500);
    }

     return Promise.resolve(true)
  };

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'neopRegistration.Done.Title'}}
      messageLabel={{
        key: isFromDormantOrExpiredKYC
          ? 'LoginReg.SavdInfo.Description'
          : 'neopRegistration.Done.Description',
      }}
      primaryButton={{
        label: {key: 'General.Done'},
        onCustomPress: onPressDone,
        loading: loading,
      }}
      loading={loading}
    />
  );
};
