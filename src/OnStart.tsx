import React, {useState} from 'react';
import {AppState, Platform, TouchableOpacity, View} from 'react-native';
import {useDispatch} from 'react-redux';

import {getVersion, getReadableVersion} from 'react-native-device-info';
import NetInfo from '@react-native-community/netinfo';
import {useTranslation} from 'react-i18next';

import API from './api';
import Text from './components/Text';
import {Util} from './util';
import {
  SetThemeAction,
  ClearAccountParentVerification,
  setNotificationAlert,
} from 'urpay/redux/redux.actions';
import AppUpdate from './container/AppUpdate';
import {getAppUpdateWhatsNewList} from './database/firestore/managers/Configuration';

import Env from 'urpay/env';
import {detectVPN} from 'react-native-vpn-status';
import {updateLocation} from './util/updateLocation';
import {VPNTracker} from './features/security/VPNTracker';

import AppContext, {
  APPLICATION_VERSION,
  IS_WHITE_LIST_ENABLED,
} from './util/AppContext';
import branchIo from './util/branchIo';
import {useTheme} from './Theme/useTheme';
import {initTheme} from './Theme/util';
import remoteConfig from './util/remoteConfig';
import {setAppIcon} from './util/appIcon';
import {
  migrateAsyncStorageToMMKV,
  migrateToSecureStorage,
} from './util/migrateAsyncStorageToMMKV';

import {useSafeAreaInsets} from 'react-native-safe-area-context';
// checking
type Props = {
  children: React.ReactNode;
};

const UPDATE_STATUS = Util.Constants.APP_UPDATE_STATUS;

/**
 * this component will be called once the application start
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
export const OnStart = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const {bottom} = useSafeAreaInsets();

  const [isConnected, setIsConnected] = React.useState(true);

  const [isLoading, setIsLoading] = React.useState(false);

  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const [appUpdateStatus, setAppUpdateStatus] = useState(
    UPDATE_STATUS.NO_UPDATE
  );

  const [isUpdateLater, setIsUpdateLater] = useState(false);
  const [updateFeatures, setUpdateFeatures] = useState<any>([]);

  const closeAppUpdate = () => setIsUpdateLater(true);

  const appState = React.useRef(AppState.currentState);

  // Load saved theme
  React.useEffect(() => {
    Util.DynamicVersions.getDynamicVersion('themes').then((themes) => {
      const currentLightTheme = themes?.lightTheme;

      if (currentLightTheme) {
        const calculatedTheme = Util.Themes.calculateTheme(currentLightTheme);
        dispatch(SetThemeAction(calculatedTheme));
      }
    });
    dispatch(ClearAccountParentVerification());
    updateLocation(dispatch);
  }, []);

  const fetchRemoteConfig = async () => {
    await Util.Functions.fetchRemoteConfig();
    // set the application icon from firebase
    setAppIcon(remoteConfig.getThemeConfig()?.appIconName);
  };

  // const fetchRemoteSplash = async () => {
  //   const SPLASH_CONFIG = Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.SPLASH_CONFIG
  //   try {
  //     const remoteSpalshStr = mmkvStorage.getString(SPLASH_CONFIG);
  //     if (remoteSpalshStr) {
  //       AppContext.setRemoteSplash(remoteSpalshStr)
  //     }

  //     setTimeout(async () => {
  //       try {
  //         const remoteSpalsh = await remoteConfig.getSplashConfig()
  //          if (remoteSpalsh && remoteSpalsh?.url && remoteSpalsh?.durationInMS > 100) {
  //           mmkvStorage.set(SPLASH_CONFIG, JSON.stringify(remoteSpalsh))
  //         } else {
  //           mmkvStorage.delete(SPLASH_CONFIG)
  //         }
  //       } catch (error) {
  //         mmkvStorage.delete(SPLASH_CONFIG)
  //       }
  //     },0)

  //   } catch (error) {
  //     mmkvStorage.delete(SPLASH_CONFIG)
  //   }
  // }
  const initialEnv = () => {
    const envs = AppContext.get(
      Util.Constants.ASYNC_STORAGE_KEYS.ENVIRONMENTS_DATA,
      true
    );
    Env.init(envs);
  };
  //check application version
  React.useEffect(() => {
    migrateAsyncStorageToMMKV();
    fetchRemoteConfig();
    initTheme();
    checkApplicationVersion();
    migrateToSecureStorage();
    initialEnv();
    // fetchRemoteSplash();
  }, []);

  /**
   * used to unsubscribe from FCM notification
   */
  React.useEffect(() => {
    return Util.Functions.notificationHandler;
  }, [Util.Functions.notificationHandler]);

  React.useEffect(() => {
    if (appState.current === 'active') {
      checkVpnStatus();
    }
    const appStateSubscription = AppState.addEventListener(
      'change',
      _handleAppStateChangeInner
    );

    Util.Functions.CheckNotificationPermission(false)
      .then(({enabled}) => {
        if (enabled === true) {
          Util.Functions.ReadNotificationMessages();
          dispatch(
            setNotificationAlert({
              isNotificationAlertShowing: false,
              isNotificationsAllowed: true,
            })
          );
        } else {
          dispatch(
            setNotificationAlert({
              isNotificationAlertShowing: true,
              isNotificationsAllowed: false,
            })
          );
        }
      })
      .catch((e) => {
        console.error('CheckNotificationPermission', e);
      });

    const unsubscribe = NetInfo.addEventListener(async (state) => {
      branchIo?.initializeBranchInviteID?.();
      if (state.isConnected === false) {
        setIsConnected(false);
      } else {
        setIsConnected(true);
      }
    });
    return () => {
      unsubscribe();
      branchIo?.unsubscribeBranchInviteID?.();
      // AppState.removeEventListener('change', _handleAppStateChangeInner);
      appStateSubscription.remove();
    };
  }, []);

  const _handleAppStateChangeInner = async (nextAppState) => {
    if (
      appState?.current?.match(/inactive|background/) &&
      nextAppState === 'active'
    ) {
      checkApplicationVersion();
      checkConnectivity();
      checkVpnStatus();
    }

    appState.current = nextAppState;
  };

  const checkApplicationVersion = async () => {
    setIsLoading(true);
    try {
      const version =
        Platform.OS === 'ios' ? getVersion() : getReadableVersion();
      AppContext.put(APPLICATION_VERSION, version, true);
      const response = await API.API_Calls.General.applicationVersionValidation(
        {
          appId: 'Consumer',
          version: `${version}`,
          appOS: Platform.OS === 'ios' ? 'IOS' : 'Android',
        }
      );

      // latest version
      const {latestVersion, forceUpdate} = response.body;

      if (!response.withError) {
        if (forceUpdate) {
          setAppUpdateStatus(UPDATE_STATUS.FORCE);
        } else {
          if (Util.Functions.IsUpgradeRequired(latestVersion, version)) {
            setAppUpdateStatus(UPDATE_STATUS.OPTIONAL);
            const newFeatures = await getAppUpdateWhatsNewList();
            setUpdateFeatures(newFeatures);
          } else {
            setAppUpdateStatus(UPDATE_STATUS.NO_UPDATE);
          }
        }
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };
  const checkConnectivity = () => {
    NetInfo.fetch().then((state) => {
      if (state.isConnected === false) {
        setIsConnected(false);
      } else {
        setIsConnected(true);
      }
    });
  };

  const checkVpnStatus = async () => {
    try {
      const isWhiteList = AppContext.get(IS_WHITE_LIST_ENABLED, true);
      if (isWhiteList) return;

      const isVpnConnected = await detectVPN();
      if (isVpnConnected) {
        // Handle VPN active state
        setIsModalOpen(Env.IS_VPN_AVAILABLE?.toLowerCase?.() === 'true');
      } else {
        // Handle VPN inactive state
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error('Error checking VPN status:', error);
    }
  };

  //todo

  const dismiss = React.useCallback(() => {
    setIsConnected(true);
  }, []);

  const isShowAppUpdate =
    [UPDATE_STATUS.FORCE, UPDATE_STATUS.OPTIONAL].includes(appUpdateStatus) &&
    !isUpdateLater;

  return (
    <View style={{flex: 1, backgroundColor: AppStylesV2.background_default}}>
      {isConnected === false && (
        <TouchableOpacity
          onPress={dismiss}
          activeOpacity={1}
          style={{
            width: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 9999,
            height: AppStylesV2.header_height + 20,
            backgroundColor: AppStylesV2.background_negative,
            justifyContent: 'flex-end',
            alignItems: 'center',
            paddingBottom: 10,
            paddingHorizontal: 20,
          }}>
          <Text
            size={4}
            color={AppStylesV2.content_inverted}
            weight={'bold'}
            align={'center'}>
            {t('general.noInternetMessage')}
            <Text
              color={AppStylesV2.content_inverted}
              weight={'bold'}
              size={4}
              align={'center'}
              style={{textDecorationLine: 'underline'}}>
              {t('general.tapHereMessage')}
            </Text>
          </Text>
        </TouchableOpacity>
      )}
      {isShowAppUpdate && !__DEV__ && !isLoading ? (
        <AppUpdate
          closeAppUpdate={closeAppUpdate}
          updateFeatures={updateFeatures}
          appUpdateStatus={appUpdateStatus}
        />
      ) : (
        props.children
      )}
      {isModalOpen && <VPNTracker isModalOpen />}
    </View>
  );
};
