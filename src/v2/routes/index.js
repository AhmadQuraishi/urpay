// @flow
import React, { useEffect, useState } from 'react';
import {
  AppState,
  PanResponder,
  Platform,
  View,
  Linking,
  DeviceEventEmitter,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Host } from 'react-native-portalize';
import {
  CommonActions,
  NavigationContainer,
  StackActions,
} from '@react-navigation/native';
import { useNavigationTheme } from './useNavigationTheme';
import { useDispatch, useSelector } from 'react-redux';
import { getApp } from '@react-native-firebase/app';
import { setSessionId } from 'urpay/utils/fhp';

import PublicNavigation from './routes.public';
import PrivateNavigation from './routes.private';
import SplashScreen from 'src/v2/components/templates/splashScreen';
import { Util } from 'src/util';
import { ComingSoon } from 'src/components/ComingSoon';
import { BlockedDevice } from './blocked';
import { PrivateRoutes, PublicRoutes } from './RoutesList';
import { parseQueryString } from './deepLinkAliases';
import { getInitialURLOnce } from 'src/v2/features/openBanking/utils/initialUrl';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';

import {
  SetLoginProcessDataAction,
  setNotificationAlert,
  LOGIN_STATUS,
  SetLoginStatus,
} from 'urpay/redux/redux.actions';
import {
  getIsPrivacyConsent,
  getLoginShowPassCode,
  getLoginStatus,
  getShowComingSoon,
  getUserConsumerId,
  getUserLatitude,
  getUserTierCode,
  getUserUpgradeConsumerRules,
} from 'urpay/redux/redux.selectors';
import _ from 'lodash';
import AppContext, { IS_SESSION_OUT } from 'urpay/utils/AppContext';
import ForceFeatureUpdate from 'src/components/ForceFeatureUpdate';
import useNavigationHandler from './useNavigationHandler';
import API from 'urpay/api';
import Env from 'urpay/env';
import { GeolocationPage } from 'src/container/enableGeolocation/geolocationPage';
import { RootReducer } from '../../../App';

const linking = {
  prefixes: ['urpay://', 'urpaySIT://'],

  getInitialURL: getInitialURLOnce,

  getStateFromPath: (path, options) => {
    const { LoginStatus } = RootReducer.getState();
    console.log('getStateFromPath.path', path);

    if (
      LoginStatus === LOGIN_STATUS.DEVICE_LOGGED_IN ||
      (path?.includes('OpenBanking') &&
        LoginStatus !== LOGIN_STATUS.USER_LOGGED_IN)
    ) {
      console.log('getStateFromPath.LoginStatus', path, LoginStatus);
      AsyncStorage.setItem(
        Util.Constants.ASYNC_STORAGE_KEYS.DEEPLINK_LOCAL,
        path
      );
    }
  },
};
const MainRoutes = (): * => {
  const navigationTheme = useNavigationTheme();
  const loginStatus = useSelector(getLoginStatus);
  const consumerId = useSelector(getUserConsumerId);
  const tierCode = useSelector(getUserTierCode);
  const showPassCode = useSelector(getLoginShowPassCode);
  const latitude = useSelector(getUserLatitude);
  const ShowComingSoon = useSelector(getShowComingSoon);
  const isPrivacyConsent = useSelector(getIsPrivacyConsent);
  console.log('tierCode index', tierCode);
  const dispatch = useDispatch();
  const [isAllowed, setIsAllowed] = React.useState(null);
  const [forwardAction, setForwardAction] = React.useState(null);
  const [isBioMetricLogin, setIsBioMetricLogin] = React.useState(null);
  const showTourStatus = React.useRef(null);
  const showLanguage = React.useRef(null);
  const appState = React.useRef(AppState.currentState);
  const timerId = React.useRef();
  //will be used to call navigation from this component
  // const navigationRef = React.useRef();
  const routeNameRef = React.useRef();
  const loginStatusRef = React.useRef(loginStatus);

  useEffect(() => {
    loginStatusRef.current = loginStatus;
  }, [loginStatus]);

  const rules = useSelector(getUserUpgradeConsumerRules);
  // console.log('==emad==', 'loginStatus', loginStatus);
  // console.log('==emad==', 'NavigationContainer', 'rules', rules);

    const deeplinkRoute = async () => {
    const route = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.DEEPLINK_LOCAL
    );
    await AsyncStorage.removeItem(
      Util.Constants.ASYNC_STORAGE_KEYS.DEEPLINK_LOCAL
    );
    if (route) {
      setTimeout(() => {
        Linking.openURL(`urpay://${route}`);
      }, 1000);
    }
  };
  
  const { navigationRef, handleNavigationChange } =
    useNavigationHandler(tierCode,deeplinkRoute);
  React.useEffect(() => {
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TIER_CODE, { tierCode });
  }, [tierCode]);
  const [isForceUpdate, setIsForceUpdate] = React.useState(false);
  React.useEffect(() => {
    setIsAllowed(true);
    const event = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.FORCE_FEATURE_UPDATE,
      () => {
        setIsForceUpdate(true);
      }
    );
    return () => {
      event.remove();
    };
  }, []);
  React.useEffect(() => {
    getAsyncStorageData();
    //initialize current date time when we open the application
    AsyncStorage.setItem(
      Util.Constants.ASYNC_STORAGE_KEYS.LAST_ACTION_TIME,
      JSON.stringify(new Date())
    );

    const appStateSubscription = AppState.addEventListener(
      'change',
      _handleAppStateChange
    );
    // setupNotification();
    return () => {
      // AppState.removeEventListener('change', _handleAppStateChange);
      appStateSubscription.remove();
    };
    //that mean the user is logged in before
  }, []);

  //set navigation in Functions class
  React.useEffect(() => {
    Util.Functions.setNavigation(navigationRef.current);
  }, [navigationRef.current]);

  React.useEffect(() => {
    resetInactivityTimeout();
  }, []);

  React.useEffect(() => {
    if (loginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
      merchantQRCodeReroute().then();
      dmpCategoryReroute().then();
    }
  }, [loginStatus]);

  const dmpCategoryReroute = async (milliseconds = 1000) => {
    const category_id = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.APPSFLYER_CATEGORY_ID
    );
    await AsyncStorage.removeItem(
      Util.Constants.ASYNC_STORAGE_KEYS.APPSFLYER_CATEGORY_ID
    );
    if (category_id) {
      setTimeout(() => {
        navigationRef.current.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              {
                name: 'MarketPlace',
                params: {
                  screen: MarketPlaceRoutesList.SEARCH,
                  params: { categoryId: category_id },
                },
              },
            ],
          })
        );
      }, milliseconds);
    }
  };

  const merchantQRCodeReroute = async () => {
    const branchId = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.MARKETPLACE_MERCHANT_ID
    );
    await AsyncStorage.removeItem(
      Util.Constants.ASYNC_STORAGE_KEYS.MARKETPLACE_MERCHANT_ID
    );
    if (branchId) {
      setTimeout(() => {
        navigationRef.current.navigate('MarketPlaceContainer', {
          screen: PrivateRoutes.FOOD_PICKUP.FOODPICKUPMENULIST,
          params: { branchId: branchId },
        });
      }, 1000);
    }
  };



  const _handleAppStateChange = async (nextAppState) => {
    if (
      appState?.current?.match(/inactive|background/) &&
      nextAppState === 'active'
    ) {
      //App has come to the foreground!
      let forwardAct = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.APPSFLYER_FORWARD
      );

      setForwardAction(forwardAct);

      if (forwardAct) {
        await AsyncStorage.removeItem(
          Util.Constants.ASYNC_STORAGE_KEYS.APPSFLYER_FORWARD
        );
        dmpCategoryReroute(500).then();
      }
      //check last time user click when the user open the app
      let lastTime = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.LAST_ACTION_TIME
      );
      if (lastTime && loginStatusRef.current === LOGIN_STATUS.USER_LOGGED_IN) {
        const lastActionDate = new Date(JSON.parse(lastTime));
        const now = new Date();
        const elapsed = now - lastActionDate;
        if (elapsed > Env.APPLICATION_TIMOUT) {
          appState.current = nextAppState;
          logoutAction();
        } else {
          if (navigationRef?.current?.route?.name === 'Chat') {
            setUserStatus('online');
          }
        }
      }
      try {
        const isAuthorized = await Util.Functions.CheckContactsPermission(
          false
        );
        if (
          isAuthorized === true &&
          loginStatus === LOGIN_STATUS.USER_LOGGED_IN
        ) {
          dispatch(SetLoginProcessDataAction({ allowedGetContacts: true }));
          await Util.SharedProcess.GetContactsList();
        }
        if (
          isAuthorized === false &&
          loginStatus === LOGIN_STATUS.USER_LOGGED_IN
        ) {
          RootReducer.dispatch(
            SetLoginProcessDataAction({ allowedGetContacts: false })
          );
        }
      } catch (e) {
        console.error('Contact Issue', e);
      }

      //Check if notification is enabled to set the state
      const { enabled } = await Util.Functions.CheckNotificationPermission(
        false
      );
      if (enabled === true) {
        dispatch(
          setNotificationAlert({
            isNotificationAlertShowing: false,
            isNotificationsAllowed: true,
          })
        );
      } else {
        dispatch(setNotificationAlert({ isNotificationsAllowed: false }));
      }

      await new Promise((resolve) => _.delay(resolve, 1000));

      /*check if we have a notification on localstorage, if yes read it and clear it at the same time*/
      let notificationData = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_DATA
      );
      if (notificationData && Util.Functions.isLoggedIn() === true) {
        await Util.Functions.PushNotificationNavigation(
          JSON.parse(notificationData)
        );

        await AsyncStorage.removeItem(
          Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_DATA
        );
      }
    }
    appState.current = nextAppState;

    if (appState.current === 'background' && nextAppState === 'background') {
      await getApp()
        .database(Env.REALTIME_DATABASE)
        .goOffline()
        .catch((re) => console.error(re));
    }
  };
  //Handle user clicks on the screen to set last time action
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponderCapture: () => resetInactivityTimeout(),
  });

  //Log user out in case of user open the application
  const logoutAction = async () => {
    const currentRouteName = AppContext.getCurrentRoute();
    if (
      currentRouteName === PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER ||
      currentRouteName ===
        PrivateRoutes.WALKING_THIRTY_MIN_GAME.WALKING_RESULT_SCREEN
    ) {
      return;
    }
    await AsyncStorage.setItem(
      Util.Constants.ASYNC_STORAGE_KEYS.LAST_ACTION_TIME,
      JSON.stringify(new Date())
    );
    //check if the application open
    if (appState?.current?.match(/inactive|background/) === null) {
      setTimeout(() => {
        dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
        try {
          const isFhpEnabled = Util.RemoteConfig.isFhpEnabled();
          if (isFhpEnabled) {
            setSessionId('', (e) => console.error('error FHP:', e));
          }
        } catch (e) {
          console.error('error logout fhp', e);
        }
        API.setHeaderData({
          fpLong: API.headerData.long,
          fpLat: API.headerData.lat,
        });
        API.clearHeaderData();
      }, 1000);
    }
  };
  const setUserStatus = (status: 'online' | 'offline') => {
    let updateStatus = {};
    updateStatus['users/' + consumerId + '/' + 'status'] = status;

    // no-undef
    // reference.update(updateStatus, (error) => {
    //   if (error) {
    //     return;
    //   }
    // });
  };

  const resetInactivityTimeout = () => {
    //set last time in async storage in case the user go to background
    try {
      AsyncStorage.setItem(
        Util.Constants.ASYNC_STORAGE_KEYS.LAST_ACTION_TIME,
        JSON.stringify(new Date())
      );
    } catch (e) {
      console.error(e);
    }

    //used to check the timeout while the app is open
    if (timerId.current) {
      clearTimeout(timerId.current);
    }
    timerId.current = setTimeout(() => {
      logoutAction();
    }, Env.APPLICATION_TIMOUT);
  };

  const getAsyncStorageData = async () => {
    try {
      const [
        isDeviceLoggedIn,
        deviceToken,
        showTourFlag,
        showLanguageFlag,
        isBioMetricLoginShow,
      ] = await Promise.all([
        AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.IS_LOGGED_IN),
        AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN, true),
        AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.SHOW_TOUR),
        AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.SHOW_LANGUAGE),
        AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO),
      ]);

      let loginStatus;
      showTourStatus.current = showTourFlag;
      showLanguage.current = showLanguageFlag;
      setIsBioMetricLogin(isBioMetricLoginShow);
      if (isDeviceLoggedIn === 'true') {
        loginStatus = LOGIN_STATUS.DEVICE_LOGGED_IN;
        //set device token in the header
        API.setHeaderData({ deviceToken: deviceToken?.deviceToken });
      } else {
        loginStatus = LOGIN_STATUS.DEVICE_NOT_REGISTERED;
      }

      const remoteSplash = AppContext.getRemoteSplash();
      setTimeout(() => {
        dispatch(SetLoginStatus(loginStatus));
      }, remoteSplash?.durationInMS || 3000);
    } catch (e) {
      Util.Functions.Logging(e, 'error');
    }
  };

  /**
   * render navigation based on OS or based on specific type
   * we can show navigation as tab or drawer
   * @param type
   * @returns {JSX.Element}
   */
  const navigationType = (type: 'dynamic' | 'tab' | 'drawer'): * => {
    if (
      ['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode) ||
      rules?.hasPendingLinkToFamilyRequest ||
      rules?.requiresParentVerification
    ) {
      if ((type === 'dynamic' && Platform.OS === 'ios') || type === 'tab') {
        return <PrivateNavigation type={'tab'} isKid={true} />;
      } else {
        return <PrivateNavigation type={'drawer'} isKid={true} />;
      }
    } else {
      if ((type === 'dynamic' && Platform.OS === 'ios') || type === 'tab') {
        return <PrivateNavigation type={'tab'} isKid={false} />;
      } else {
        return <PrivateNavigation type={'drawer'} isKid={false} />;
      }
    }
  };
  const initialRoute = (loginStat) => {
    if (loginStat === LOGIN_STATUS.DEVICE_NOT_REGISTERED) {
      if (showTourStatus.current === 'false') {
        return PublicRoutes.AUTHENTICATION.LANDING_AUTHENTICATION;
      } else {
        return PublicRoutes.TOUR;
      }
    }
    const isSessionOut = AppContext.get(IS_SESSION_OUT);
    AppContext.put(IS_SESSION_OUT, false);
    if (loginStat === LOGIN_STATUS.DEVICE_LOGGED_IN) {
      if (
        isSessionOut ||
        showPassCode === true ||
        isBioMetricLogin !== 'true'
      ) {
        return PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE;
      } else {
        return PublicRoutes.AUTHENTICATION.QUICK_LOGIN_CAMERA;
      }
    }
  };

  const handleDeepLink = async ({ url }: { url: string }) => {
    try {
      const { LoginStatus } = RootReducer.getState();

      if (LoginStatus !== LOGIN_STATUS.USER_LOGGED_IN) {
        return;
      }

      const replaceList = [
        'urpay://w/transfer/',
        'urpay://w/takaful/',
        'urpay://w/offers/',
        'urpay://w/TelecomRecharge/',
        'urpay://w/t/marketPlace/',
        'urpay://w/payments/',
        'urpay://w/f/',
        'urpay://w/',
        'urpay://onboarding/',
        'urpay://',
        'urpaySIT://w/transfer/',
        'urpaySIT://w/takaful/',
        'urpaySIT://w/offers/',
        'urpaySIT://w/TelecomRecharge/',
        'urpaySIT://w/t/marketPlace/',
        'urpaySIT://w/payments/',
        'urpaySIT://w/f/',
        'urpaySIT://w/',
        'urpaySIT://onboarding/',
        'urpaySIT://',
        'Urpay://',
      ];
      // Everything below comes from the Firebase deeplinkingConfig:
      // routeToScreenName (link -> route), screensParams (path params),
      // parentRoutes (route -> parent navigator, "" for none), linkParams (default params per link).
      let routeConfig = {};
      try {
        routeConfig =
          JSON.parse(Util.RemoteConfig.deepLinkingMap()?._value) ?? {};
      } catch (e) {
        routeConfig = {};
      }
      const routeToScreenName = routeConfig.routeToScreenName ?? {};
      const parentRoutes = routeConfig.parentRoutes ?? {};
      const linkParams = routeConfig.linkParams ?? {};
      const toRouteName = (name) => routeToScreenName[name] || name;

      const reg = /(cardActivation|cardLinkingNFC)\/(\S+)/;
      const foundResult = url.match(reg);
      if (foundResult?.length === 3) {
        DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.BRACELET_NFC,
          foundResult[2]
        );
        return;
      }

      const screensParams = routeConfig.screensParams ?? {};

      const [rawUrl, queryString] = url.split('?');

      const cleanedUrl = replaceList.reduce(
        (acc, item) => acc.replace(item, ''),
        rawUrl
      );

      const routes = cleanedUrl.split('/');
      let routeName = toRouteName(routes[0]);
      let payload = {};
      let parentRouteName = null;

      if (queryString) {
        if (routes.length > 1) {
          parentRouteName = routeName;
          routeName = toRouteName(routes[1]);
        }

        const searchParams = new URLSearchParams(queryString);
        for (const [key, val] of searchParams) {
          payload[key] = val.trim();
        }

        if (Object.keys(payload).length === 0) {
          payload = parseQueryString(queryString);
        }
      } else if (routes.length > 1) {
        let i = 0;
        let expectedName = toRouteName(routes[i]);
        let paramNames = [];

        while (expectedName) {
          paramNames = screensParams[expectedName] || [];
          paramNames.forEach((name, index) => {
            payload[name] = routes[routes.length - paramNames.length + index];
          });
          if (paramNames.length || !routes[i + 1]) {
            break;
          }

          expectedName = toRouteName(routes[++i]);
        }

        if (routeName !== expectedName) {
          parentRouteName = routeName;
          routeName = expectedName;
        }
      }

      if (parentRouteName === 'CUSTOM_EVENT' && routeName) {
        DeviceEventEmitter.emit(routeName, payload);
        return;
      }

      payload = {
        ...linkParams[routes[0]],
        ...linkParams[routes[1]],
        ...payload,
      };
      if (routeName in parentRoutes) {
        parentRouteName = parentRoutes[routeName] || null;
      }

      if (navigationRef.canGoBack()) {
        navigationRef.dispatch(StackActions?.popToTop());
      }

      if (parentRouteName) {
        const initial = payload.hasOwnProperty('initial')
          ? payload.initial === 'true'
          : undefined;

        navigationRef.current?.navigate(parentRouteName, {
          screen: routeName,
          params: payload,
          initial: initial,
        });
      } else {
        navigationRef.current?.navigate(routeName, payload);
      }
    } catch (e) {
      console.error('Error handling deep link', e);
    }
  };
  const toggleForceUpdate = () => {
    setIsForceUpdate(false);
  };

  console.log('this is the status ', loginStatus);
  const authMode =
    loginStatus === LOGIN_STATUS.USER_LOGGED_IN && rules !== null
      ? 'private'
      : 'public';

  const renderContent = () => {
    if (isForceUpdate) {
      return (
        <ForceFeatureUpdate toggleForceUpdate={() => toggleForceUpdate()} />
      );
    }
    if (loginStatus === null || isAllowed === null || !latitude) {
      return <SplashScreen />;
    } else if (isAllowed === false) {
      return <BlockedDevice />;
      // }
      // else if (loginStatus === LOGIN_STATUS.USER_LOGGED_IN && rules !== null) {
      //   console.log(
      //     '==emad==',
      //     'Private NavigationContainer',
      //   );
      //   return (
      //     <View style={{ flex: 1 }} {...panResponder.panHandlers}>
      //       <NavigationContainer
      //         ref={navigationRef}
      //         theme={navigationTheme}
      //         linking={linking}
      //         onReady={() => {
      //           routeNameRef.current =
      //             navigationRef.current.getCurrentRoute().name;
      //           Linking.addEventListener('url', handleDeepLink);
      //         }}
      //         onStateChange={handleNavigationChange}
      //       >
      //         <Host>{navigationType('tab')}</Host>
      //       </NavigationContainer>
      //       {ShowComingSoon && <ComingSoon />}
      //     </View>
      //   );
    } else {
      return (
        <View style={{ flex: 1 }} {...panResponder.panHandlers}>
          <NavigationContainer
            key={authMode}
            ref={navigationRef}
            theme={navigationTheme}
            linking={linking}
            onReady={() => {
           
              routeNameRef.current =
                navigationRef.current.getCurrentRoute().name;
              Linking.addEventListener('url', handleDeepLink);
            }}
            onStateChange={handleNavigationChange}
          >
            <Host>
              {authMode === 'private' ? (
                <>{navigationType('tab')}</>
              ) : (
                <PublicNavigation
                  initialRouteName={initialRoute(loginStatus)}
                />
              )}
            </Host>
          </NavigationContainer>
          {ShowComingSoon && <ComingSoon />}
        </View>
      );
    }
  };

  return (
    <>
      {renderContent()}
      <GeolocationPage />
    </>
  );
};

export default MainRoutes;
