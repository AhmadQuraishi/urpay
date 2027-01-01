import {useCallback, useEffect, useMemo} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {crashlyticsRecordError, Util} from 'urpay/utils';
import {SetLoginProcessDataAction} from 'urpay/redux/redux.actions';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import {FIREBASE_REGISTRATION_FLOW} from 'src/firebase/constant';
import {PublicRoutes} from 'src/v2/routes/RoutesList';

export const useController = () => {
  const navigation = useNavigation();
  const {t} = useTranslation();
  const dispatch = useDispatch();

  // Bulk user logic ported from v1: src/features/authentication/registration/registrationSetupPasscode.js
  const isBulkUser = useMemo(() => Util.Functions.isBulkUser(), []);

  useEffect(() => {
    analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
      steps: FIREBASE_REGISTRATION_FLOW.STEPS.PASSCODE_VIEW,
    });
  }, []);

  const onSubmit = useCallback(
    async (passcode: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        try {
          if (Util.Functions.PasscodeValidation(passcode) === false) {
            reject();
            dispatch(SetToast(t('authentication.messages.21'), 'warning'));
            crashlyticsRecordError(
              new Error('authentication.messages.21'),
              FIREBASE_REGISTRATION_FLOW.STEPS.PASSCODE_NEXT
            );
            return;
          }
          dispatch(SetLoginProcessDataAction({passcode: passcode}));
          resolve();
          // navigate to confirmPasscode
          (navigation as any).navigate(
            PublicRoutes.AUTHENTICATION.REGISTRATION_PASSCODE_CONFIRM
          );
          analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
            steps: FIREBASE_REGISTRATION_FLOW.STEPS.PASSCODE_NEXT,
          });
        } catch (e: any) {
          console.error(e);
          crashlyticsRecordError(
            e,
            FIREBASE_REGISTRATION_FLOW.STEPS.PASSCODE_NEXT
          );
          reject();
        }
      });
    },
    [dispatch, navigation, t]
  );

  const handleCancel = useCallback((): void => {
    (navigation as any).reset({
      index: 1,
      routes: [
        {
          name: PublicRoutes.AUTHENTICATION.LANDING_AUTHENTICATION,
        },
        {name: PublicRoutes.AUTHENTICATION.REGISTRATION},
      ],
    });
  }, [navigation]);

  return {
    onSubmit,
    handleCancel,
    isBulkUser,
  };
};
