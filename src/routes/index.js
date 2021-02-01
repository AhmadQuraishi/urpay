// @flow

import * as React from "react";
import { Platform, PanResponder, View, AppState } from "react-native";
import AsyncStorage from "@react-native-community/async-storage";
import PublicNavigation from "./routes.public";
import { NavigationContainer } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { LOGIN_STATUS, SetLoginStatus } from "../redux/redux.actions/setLoginStatus";
import API from "../api";
import PrivateNavigation from "./routes.private";
import { Splashscreen } from "../components/Splashscreen";
import { Util } from "../util";
import { Topup_Success } from "../container/topup.success";
import { ComingSoon } from "../components/ComingSoon";
import type { ReducerTypes } from "../redux/redux.reducers";
import { RootReducer } from "../../App";
import BackgroundTimer from "react-native-background-timer";

const MainRoutes = (props) => {
    const reduxState: ReducerTypes = useSelector((state) => state);
    const dispatch = useDispatch();
    const showTourStatus = React.useRef(null);
    const appState = React.useRef(AppState.currentState);
    const isLoggedOut = React.useRef(false);
    const timerId = React.useRef();


    React.useEffect(() => {
        getAsyncStorageData();
        AppState.addEventListener("change", _handleAppStateChange);

        return () => {
            AppState.removeEventListener("change", _handleAppStateChange);
        };
        //that mean the user is logged in before
    }, []);


    React.useEffect(() => {
        resetInactivityTimeout();
    }, []);

    const _handleAppStateChange = (nextAppState) => {
        if (
          appState.current.match(/inactive|background/) &&
          nextAppState === "active") {
            if (isLoggedOut.current === true) {
                dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
                isLoggedOut.current = false;
            }
        }
        appState.current = nextAppState;
    };

    const logout = () => {
        isLoggedOut.current = true;
    };

    const panResponder =
      PanResponder.create({
          onStartShouldSetPanResponderCapture: () => resetInactivityTimeout(),
      });


    const logoutAction = () => {
        if (appState.current.match(/inactive|background/)) {
            isLoggedOut.current = true;
        } else {
            dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
        }
    };

    const resetInactivityTimeout = () => {

        if (Platform.OS === "android") {
            if (timerId.current) {
                BackgroundTimer.clearTimeout(timerId.current);
            }
            timerId.current = BackgroundTimer.setTimeout(() => {
                // this will be executed once after 10 seconds
                // even when app is the the background
                logoutAction();
            }, 1 * 60 * 1000);

// Cancel the timeout if necessary

        } else {
            if (timerId.current) {
                BackgroundTimer.clearTimeout(timerId);
            }
            BackgroundTimer.start();
            timerId.current = BackgroundTimer.setTimeout(() => {
                // this will be executed once after 10 seconds
                // even when app is the the background
                isLoggedOut.current = true;
            }, 1 * 60 * 1000);

            BackgroundTimer.stop();
        }
        //rest of code will be performing for iOS on background too
    };


    const getAsyncStorageData = async () => {
        try {
            const [isDeviceLoggedIn, deviceToken, showTourFlag] = await Promise.all([
                AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.IS_LOGGED_IN),
                AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.DEVICE_TOKEN),
                AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.SHOW_TOUR),
            ]);

            let loginStatus;
            showTourStatus.current = showTourFlag;
            if (isDeviceLoggedIn === "true") {
                loginStatus = LOGIN_STATUS.DEVICE_LOGGED_IN;
                //set device token in the header
                API.setHeaderData({ deviceToken: deviceToken });
            } else {
                loginStatus = LOGIN_STATUS.DEVICE_NOT_REGISTERED;
            }
            setTimeout(() => {
                dispatch(SetLoginStatus(loginStatus));
            }, 3000);
        } catch (e) {
            Util.Functions.Logging(e, "error");
        }
    };

    /**
     * render navigation based on OS or based on specific type
     * we can show navigation as tab or drawer
     * @param type
     * @returns {JSX.Element}
     */
    const navigationType = (type: "dynamic" | "tab" | "drawer"): * => {
        if ((type === "dynamic" && Platform.OS === "ios") || type === "tab") {
            return <PrivateNavigation type={"tab"} />;
        } else {
            return <PrivateNavigation type={"drawer"} />;
        }
    };

    const initialRoute = (loginStat) => {
        if (loginStat === LOGIN_STATUS.DEVICE_NOT_REGISTERED) {
            if (showTourStatus.current === "false") {
                return "Registration";
            } else {
                return "Tour";
            }
        }
        if (loginStat === LOGIN_STATUS.DEVICE_LOGGED_IN) {
            return "LoginWithCamera";
        }
    };

    if (reduxState.LoginStatus === null) {
        return <Splashscreen />;
    } else {
        return (
          <View style={{ flex: 1 }} {...panResponder.panHandlers}>
              <NavigationContainer>
                  {
                      reduxState.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN ? navigationType("tab")
                        : <PublicNavigation initialRouteName={initialRoute(reduxState.LoginStatus)} />
                  }
              </NavigationContainer>
              {reduxState.ShowComingSoon && <ComingSoon />}
          </View>
        );

    }
};

export default MainRoutes;
