// @flow

import getTestId from 'src/util/getTestId';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Loader } from '../../../components/Loader';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Keychain from 'react-native-keychain';
import { LOGIN_STATUS, SetLoginStatus } from 'urpay/redux/redux.actions';
import { Util, crashlyticsLogs, crashlyticsRecordError } from 'urpay/utils';
import API from 'urpay/api';
import { PublicRoutes } from 'src/routes/RoutesList';

import { SetLoginProcessDataAction } from 'urpay/redux/redux.actions';
import type { APIResponseType } from 'urpay/types';
import { useTheme } from 'src/Theme/useTheme';
import { AppHeader } from 'src/components/AppHeaderV2';
import { useAuthController } from 'src/features/authentication/registration/useAuthController';
import AppContext, {
  FIRST_LOGIN_AFTER_REGISTRATION_SKIP_CONSENT,
} from 'urpay/utils/AppContext';

const QuickLoginCamera = () => {
  const { AppStylesV2 } = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { t, i18n } = useTranslation();
  const [submitting, setSubmitting] = React.useState(false);
  const shouldChangeState = React.useRef(true);
  const route = useRoute();
  const { navigationAction, navigationProcess } = useAuthController();

  useFocusEffect(
    React.useCallback(() => {
      API.lastLoginDate = null;
      shouldChangeState.current = true;
      getDetailsFromLocalStorage().then();
      return () => {
        shouldChangeState.current = false;
      };
    }, [])
  );

  const onFinishLogin = (forceStopBio) => {
    if (forceStopBio) clearTimeout(forceStopBio);

    setSubmitting(false);
    navigation.navigate(PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE);
  };

  const getDetailsFromLocalStorage = async () => {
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
  };

  const onLogin = async () => {
    crashlyticsLogs('On Call Login Function - In quickLoginCamera.js');
    let deviceToken = AppContext.get(
      Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN,
      true
    );
    if (typeof deviceToken === 'string') {
      deviceToken = JSON.parse(deviceToken);
    }
    API.setHeaderData({ deviceToken: deviceToken?.deviceToken });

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
        authenticationPrompt: { title: t('general.biometricLogin') },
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
    } catch (e) {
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
    //user has been authenticated using biometric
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

          // Clear post-registration session flag on successful biometric login
          try {
            const before = AppContext.get(
              FIRST_LOGIN_AFTER_REGISTRATION_SKIP_CONSENT,
              true
            );
            if (before === true) {
              AppContext.delete(
                FIRST_LOGIN_AFTER_REGISTRATION_SKIP_CONSENT,
                true
              );
            }
          } catch (e) {}

          shouldChangeState.current = false;
          await navigationAction();
        }
      } catch (e) {
        const error = (e: APIResponseType);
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
        // dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setSubmitting(false);
      }
    } else {
      crashlyticsLogs(
        'When Have No deviceId or password - In quickLoginCamera.js'
      );

      onFinishLogin(forceStopBio);
      // dispatch(SetToast(API.getErrorMessage(''), 'danger'));
    }
  };

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.40665c75-d821-4958-9bb9-f6834d0e59f7')}
      style={{ flex: 1, backgroundColor: AppStylesV2.background_default }}
    >
      <AppHeader disableSafeArea/>
      <Loader
        {...getTestId('Loader.2b82fba5-2491-4608-a871-3f0fd37d6aaf')}
        visible={submitting || navigationProcess}
      />
    </SafeAreaView>
  );
};

export default QuickLoginCamera;
