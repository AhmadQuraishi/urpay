import {useState, useRef, useCallback} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Keychain from 'react-native-keychain';
// Utils and API
import {Util, crashlyticsLogs, crashlyticsRecordError} from 'urpay/utils';
import API from 'urpay/api';
import AppContext from 'urpay/utils/AppContext';
import {PublicRoutes} from 'src/v2/routes/RoutesList';
// Redux
import {SetLoginProcessDataAction} from 'urpay/redux/redux.actions';
// Hooks
import {useAuthController} from 'src/v2/hooks/useAuthController';

// Types
interface APIResponseType {
  errorCode?: string;
  body?: any;
}

export const useController = () => {
  // Hooks
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  // Auth controller
  const {navigationAction, navigationProcess} = useAuthController();

  // State
  const [submitting, setSubmitting] = useState(false);

  // Refs
  const shouldChangeState = useRef(true);

  // Helper functions
  const onFinishLogin = useCallback(
    (forceStopBio?: NodeJS.Timeout) => {
      if (forceStopBio) clearTimeout(forceStopBio);
      setSubmitting(false);
      navigation.navigate(PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE);
    },
    [navigation]
  );

  const getDetailsFromLocalStorage = useCallback(async () => {
    try {
      const [name, poi, mobile] = await Promise.all([
        AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.NAME, true),
        AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.POI, true),
        AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.MOBILE, true),
      ]);

      if (poi && mobile?.mobile) {
        dispatch(
          SetLoginProcessDataAction({
            poiNumber: poi,
            mobile: mobile.mobile,
          })
        );
      }
      if (shouldChangeState.current) {
        await onLogin();
      }
    } catch (e) {
      console.error(e);
    }
  }, [dispatch]);

  const onLogin = useCallback(async () => {
    crashlyticsLogs('On Call Login Function - In quickLoginCamera.js');
    const deviceToken = AppContext.get(
      Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN,
      true
    );

    API.setHeaderData({deviceToken: deviceToken?.deviceToken});

    const forceStopBio = setTimeout(() => {
      crashlyticsRecordError(
        new Error('Login Process Timeout Function called')
      );
      onFinishLogin();
    }, 10000);

    let deviceId, password;

    try {
      crashlyticsLogs('Start onLogin Function - In quickLoginCamera.js');
      setSubmitting(true);
      const isBioEnabled = await Util.Functions.IsDeviceSupportBio();
      crashlyticsLogs(
        'After IsDeviceSupportBio Success - In quickLoginCamera.js'
      );
      const cred = await Util.Functions.BioAuthentication({
        accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
        authenticationPrompt: {title: t('general.biometricLogin')},
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
        authenticationType: Keychain.AUTHENTICATION_TYPE.BIOMETRICS,
      });

      crashlyticsLogs(
        'After BioAuthentication Success - In quickLoginCamera.js'
      );

      if (cred && isBioEnabled) {
        deviceId = cred.username;
        password = cred.password;

        crashlyticsLogs(
          'User Have deviceId, password - In quickLoginCamera.js'
        );
      } else {
        crashlyticsLogs('Failed Fetching Bio Data - In quickLoginCamera.js');

        onFinishLogin(forceStopBio);
        return Promise.resolve('requirePassword');
      }
    } catch (e: any) {
      setSubmitting(false);
      switch (e.code) {
        case '-128':
          navigation.navigate(PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE);
          break;
        case '-25293':
          navigation.navigate(PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE);
          break;
      }

      crashlyticsLogs('When Bio metric failed - In quickLoginCamera.js');
      crashlyticsRecordError(e);

      clearTimeout(forceStopBio);
      return;
    }

    // User has been authenticated using biometric
    if (deviceId && password) {
      try {
        crashlyticsLogs(
          'Start SharedProcess LoginProcess - In quickLoginCamera.js'
        );

        await AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.LAST_ACTION_TIME,
          JSON.stringify(new Date())
        );
        AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.POI, true);

        await Util.SharedProcess.softLogin({
          passcode: password,
          lang: i18n.language,
        });

        if (shouldChangeState.current) {
          crashlyticsLogs(
            'SharedProcess LoginProcess Success - In quickLoginCamera.js'
          );
          clearTimeout(forceStopBio);

          shouldChangeState.current = false;
          await navigationAction();
        }
      } catch (e: any) {
        const error = e as APIResponseType;
        if (error?.errorCode === 'E430266') {
          dispatch(
            SetLoginProcessDataAction({
              pendingTermsAndConditionVersion:
                error.body.pendingTermsAndConditionVersion || null,
            })
          );
          navigation?.navigate(
            PublicRoutes.AUTHENTICATION.TERMS_AND_CONDITIONS
          );
          return;
        }
        crashlyticsLogs(
          'When SharedProcess LoginProcess Failed - In quickLoginCamera.js'
        );
        crashlyticsRecordError(e);

        onFinishLogin(forceStopBio);
      } finally {
        setSubmitting(false);
      }
    } else {
      crashlyticsLogs(
        'When Have No deviceId or password - In quickLoginCamera.js'
      );

      onFinishLogin(forceStopBio);
    }
  }, [t, i18n, navigation, dispatch, onFinishLogin, navigationAction]);

  // Focus effect handler
  const onFocusEffect = useCallback(() => {
    API.lastLoginDate = null as any;
    shouldChangeState.current = true;
    getDetailsFromLocalStorage();
    return () => {
      shouldChangeState.current = false;
    };
  }, [getDetailsFromLocalStorage]);

  return {
    submitting,
    navigationProcess,
    onFocusEffect,
  };
};
