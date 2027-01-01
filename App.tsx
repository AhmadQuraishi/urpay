// @flow
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */
import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { DeviceEventEmitter, NativeModules, View } from 'react-native';
import codePush from '@code-push-next/react-native-code-push';
import { Provider } from 'react-redux';
import { applyMiddleware, createStore } from 'redux';
import { QueryClientProvider } from '@tanstack/react-query';
import JailMonkey from 'jail-monkey';
import { analytics } from 'src/analytics';

import { crashlyticsLogs, Util } from 'urpay/utils';
import Reducers from './src/redux/store';
import CustomToast from './src/components/customToast';
import MainRoutesV2 from './src/v2/routes';
import { ActivityIndicator } from './src/components/ActivityIndicator';
import { OnStart } from './src/OnStart';
import UseAxiosHandler from './src/hooks/useAxiosHandler';
import useImportLocalization from './src/hooks/useImportLocalization';
import queryClient from './src/Query';
import RootedDevice from './src/container/rootedDevice';
import Env from './env';
import stateChangeMiddleware from 'urpay/redux/middleWare/stateChangeMiddleware';
import { ThemeProvider } from 'src/Theme/themeProvider';
import { useTheme } from 'src/Theme/useTheme';
import {
  addSslPinningErrorListener,
  initializeSslPinning,
} from 'react-native-ssl-public-key-pinning';
import remoteConfig from 'urpay/utils/remoteConfig';
import { getCurrentAppTheme } from 'src/Theme/util';
import { AppStylesV2 } from 'src/AppV2.style';
import { setUserMobileInCrashlytics } from 'urpay/utils/FUNC/crashlyticsUtils';
import { Host } from 'react-native-portalize';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import MainRoutesLegacy from 'urpay/routes';
import {
  getRouteMode,
  ROUTE_MODE_CHANGED_EVENT,
} from 'src/components/RouteModeSwitcher';
import type { RouteMode } from 'src/components/RouteModeSwitcher';

export const RootReducer = createStore(
  Reducers,
  applyMiddleware(stateChangeMiddleware)
);
const { JailRooted } = NativeModules;
const isJailBroken = Util.Functions.IsIOS()
  ? JailMonkey.isJailBroken()
  : JailRooted.isJailBroken;

const App = () => {
  if (!__DEV__) {
    console.log = () => {};
  }

  UseAxiosHandler();
  // const navigation = useNavigation();
  const [loadedLang] = useImportLocalization();
  const [routeMode, setRouteMode] = useState<RouteMode>(getRouteMode());

  useEffect(() => {

    analytics.startSession();
    const subscription = DeviceEventEmitter.addListener(
      ROUTE_MODE_CHANGED_EVENT,
      (mode: RouteMode) => setRouteMode(mode)
    );
    return () => subscription.remove();
  }, []);

  const MainRoutes = MainRoutesV2//routeMode === 'v2' ? MainRoutesV2 : MainRoutesLegacy;
  const configSSLPenning = async () => {
    try {
      let key = Env.BASE_URL_1.replace('https://', '');
      key = key.slice(0, key.indexOf('/'));

      const sslPenningConfig = remoteConfig.getSSLPinningConfig(false);
      // if (sslPenningConfig.enabled) {
      const pinningConfig = {};
      pinningConfig[key] = {
        includeSubdomains: true,
        publicKeyHashes: [],
      };

      //Reading from remote config
      pinningConfig[key].publicKeyHashes?.push?.(
        ...sslPenningConfig.publicKeyHashes
      );

      //Reading from env
      pinningConfig[key].publicKeyHashes?.push?.(
        ...(Env.PUBLIC_KEY_HASHES || [])
      );
      const setHashes = new Set(pinningConfig[key].publicKeyHashes);
      pinningConfig[key].publicKeyHashes = Array.from(setHashes);

      initializeSslPinning(pinningConfig)
        .then()
        .catch((e) => {
          throw e;
        });
      // }
    } catch (error) {
      console.log('Error configuring SSL Pinning', error);
    }
  };
  useEffect(() => {
    setUserMobileInCrashlytics();
    configSSLPenning();
    const unsubscribe = DeviceEventEmitter.addListener(
      Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SSL_PINNING_CONFIG,
      configSSLPenning
    );
    return () => {
      unsubscribe.remove();
    };
  }, []);

  if (loadedLang === false) {
    const currentTheme = getCurrentAppTheme();
    let background_action = AppStylesV2.background_action;
    try {
      if (currentTheme) {
        background_action =
          JSON.parse(currentTheme?.json).background_action ||
          AppStylesV2.background_action;
      }
    } catch (error) {}
    return (
      <View style={{ flex: 1, backgroundColor: background_action }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <Provider store={RootReducer}>
          <Host>
            <SafeAreaProvider>
              <CustomToast isParent={true}>
                <OnStart>
                  <MainRoutes />
                  {/*<Pages_SendMoney/>*/}
                </OnStart>
              </CustomToast>
            </SafeAreaProvider>
          </Host>
        </Provider>
      </QueryClientProvider>
    </ThemeProvider>
  );
};

const MainApp =
  Env?.environmentValue?.toLowerCase() !== 'sit' && isJailBroken
    ? RootedDevice
    : App;
let codePushOptions = {
  checkFrequency: codePush.CheckFrequency.ON_APP_START,
  
};
export default codePush(codePushOptions)(MainApp);
