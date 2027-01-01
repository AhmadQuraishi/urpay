import {useEffect, useRef, useCallback} from 'react';
import {Dynatrace} from '@dynatrace/react-native-plugin';
import {Util} from 'src/util';
import {
  StackActions,
  useNavigationContainerRef,
} from '@react-navigation/native';
import AppContext from 'src/util/AppContext';
import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing, SetIsTabsTransparent} from 'src/redux/redux.actions';
import {PrivateRoutes, PublicRoutes} from './RoutesList';
import {DeviceEventEmitter} from 'react-native';
import {getLoginStatus, getUserIsIdExpired} from 'src/redux/redux.selectors';
import {analytics} from 'src/analytics';
const useNavigationHandler = (tierCode,deeplinkRoute) => {
  const navigationRef = useNavigationContainerRef();
  const dispatch = useDispatch();
  const featureFlag = Util.RemoteConfig.getFeatureFlags();
  const tierRef = useRef(tierCode);
  const loginStatus = useSelector(getLoginStatus);
  const isIdExpired = useSelector(getUserIsIdExpired);

  const isIdExpiredRef = useRef(isIdExpired);
  const lastLoggedScreenRef = useRef(null);

  useEffect(() => {
    isIdExpiredRef.current = isIdExpired;
  }, [isIdExpired]);

  useEffect(() => {
    const event = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.TIER_CODE,
      (res) => {
        tierRef.current = res?.tierCode;
      }
    );
    return () => {
      event.remove();
    };
  }, []);

  const handleNavigationChange = useCallback(async () => {

    const previousRouteName = AppContext.getCurrentRoute();
    const currentRoute = navigationRef.getCurrentRoute();
    const currentRouteName = currentRoute?.name;

    const screenNameSuffix = currentRoute?.params?.screenNameSuffix;
    const analyticsScreenName = screenNameSuffix
      ? `${currentRouteName}.${screenNameSuffix}`
      : currentRouteName;
    AppContext.setCurrentRoute(currentRouteName);
    if (currentRouteName === PrivateRoutes.MAIN_TABS.DASHBOARD_HOME) {
      dispatch(SetIsTabsShowing(true));
      if (previousRouteName !== currentRouteName) {
        deeplinkRoute();
      }
    } else {
      dispatch(SetIsTabsTransparent(false));
    }
    if (
      previousRouteName === currentRouteName &&
      currentRouteName !== PrivateRoutes.MAIN_TABS.DASHBOARD_HOME
    ) {
      if (!Util.Functions.isFeatureAccessible(currentRouteName, featureFlag)) {
        setImmediate(() => {
          if (
            currentRouteName !== PrivateRoutes.MAIN_TABS.DASHBOARD_HOME &&
            navigationRef.canGoBack()
          ) {
            navigationRef.goBack();
          }
        });

        return;
      }

      // if (
      //   isIdExpiredRef.current &&
      //   [
      //     PrivateRoutes.TRANSFERS.SEND_MONEY_URPAY_PROCESS,

      //     /* Wait for BA to check and confirm the screens */

      //     // PrivateRoutes.PAYMENTS_TAB.PAYMENTS,
      //     // 'transfer',
      //     // MarketPlaceRoutesList.DIGITAL.MARKETPLACE_MAIN_PAGE,
      //     // PrivateRoutes.CARDS.CARD_ISSUANCE,
      //   ].some((value) => value === currentRouteName)
      // ) {
      //   setImmediate(() => {
      //     if (navigationRef.canGoBack()) {
      //       navigationRef.goBack();
      //     } else {
      //       navigationRef.navigate(PrivateRoutes.DASHBOARD.UPDATE_BIRTH_DATE);
      //     }
      //   });
      // }

    }
    if ( analyticsScreenName && lastLoggedScreenRef.current !== analyticsScreenName) {
      lastLoggedScreenRef.current = analyticsScreenName;
      Util.Functions.Logging(`Route Name: ${analyticsScreenName}`, 'info');
      analytics.logScreenView(analyticsScreenName);
    }
  }, [navigationRef, dispatch, featureFlag]);

  // useEffect(() => {
  //   handleNavigationChange().then();
  // }, [handleNavigationChange]);

  useEffect(() => {
    const unsubscribe = navigationRef.addListener(
      'state',
      handleNavigationChange
    );
    return () => unsubscribe();
  }, [navigationRef, handleNavigationChange]);

  useEffect(() => {
    AppContext.setNavigationRef(navigationRef);
  }, [navigationRef]);

  // useEffect(() => {
  //   const unsubscribeBeforeRemove = navigationRef.addListener(
  //     'beforeRemove',
  //     (e) => {
  //       const {action} = e?.data;
  //       const nextRouteName =
  //         action?.payload?.params?.screen ?? action?.routeName;

  //       if (!Util.Functions.isFeatureAccessible(nextRouteName, featureFlag)) {
  //         e?.preventDefault();
  //         if (nextRouteName !== PrivateRoutes.DASHBOARD.DASHBOARD) {
  //           navigationRef.navigate(
  //             loginStatus === LOGIN_STATUS.USER_LOGGED_IN
  //               ? PrivateRoutes.DASHBOARD.DASHBOARD
  //               : PublicRoutes.AUTHENTICATION.LANDING_AUTHENTICATION,
  //           );
  //         }
  //       }
  //     },
  //   );
  //   return () => unsubscribeBeforeRemove();
  // }, [navigationRef, featureFlag]);

  return {navigationRef, handleNavigationChange};
};

export default useNavigationHandler;
