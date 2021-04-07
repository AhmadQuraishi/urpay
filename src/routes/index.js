// @flow

import * as React from 'react';
import {Platform, PanResponder, View, AppState} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import axios from 'axios';
import {getUniqueId} from 'react-native-device-info';
import PublicNavigation from './routes.public';
import {NavigationContainer} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import {LOGIN_STATUS, SetLoginStatus} from '../redux/redux.actions/setLoginStatus';
import API from '../api';
import PrivateNavigation from './routes.private';
import {Splashscreen} from '../components/Splashscreen';
import {Util} from '../util';
import {Topup_Success} from '../container/topup.success';
import {ComingSoon} from '../components/ComingSoon';
import type {ReducerTypes} from '../redux/redux.reducers';
import {RootReducer} from '../../App';
import BackgroundTimer from 'react-native-background-timer';
import SetUserDetails from '../redux/redux.actions/setUserDetails';
import Env from '../../env';
import {BlockedDevice} from './blocked';
import {PrivateRoutes} from './RoutesList';
import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';

const MainRoutes = (props) => {
    const reduxState: ReducerTypes = useSelector((state) => state);
    const dispatch = useDispatch();
    const [isAllowed, setIsAllowed] = React.useState(null);
    const showTourStatus = React.useRef(null);
    const appState = React.useRef(AppState.currentState);
    const isLoggedOut = React.useRef(false);
    const timerId = React.useRef();
    //will be used to call navigation from this component
    const navigationRef = React.useRef();


    React.useEffect(() => {
        setIsAllowed(true);
        // axios.get(Env.strap_url2, {params: {deviceId: getUniqueId()}})
        //     .then(response => {
        //         if (response.data?.length === 0) {
        //             setIsAllowed(true);
        //         } else {
        //             setIsAllowed(true);
        //         }
        //     })
        //     .catch(e => {
        //         setIsAllowed(true);
        //         console.log(e);
        //     });
    }, []);

    React.useEffect(() => {
        getAsyncStorageData();

        //initialize current date time when we open the application
        AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.LAST_ACTION_TIME, JSON.stringify(new Date()));


        AppState.addEventListener('change', _handleAppStateChange);
        // setupNotification();
        return () => {
            AppState.removeEventListener('change', _handleAppStateChange);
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


    const _handleAppStateChange = async (nextAppState) => {
        if (
            appState.current.match(/inactive|background/) &&
            nextAppState === 'active') {
            //check last time user click when the user open the app
            let lastTime = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.LAST_ACTION_TIME);
            if (lastTime) {
                lastTime = JSON.parse(lastTime);
                lastTime = moment().diff(new Date(lastTime), 'milliseconds');
                if (lastTime > Env.timeout) {
                    setTimeout(() => {
                        dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
                    }, 500);
                }
            }

            //Check if notification is enabled to set the state
            const {enabled, isFirstTime} = await Util.Functions.CheckNotificationPermission(false);
            if (enabled === true) {
                dispatch(SetUserDetails({isNotificationAlertShowing: false, isNotificationsAllowed: true}));
            } else {
                dispatch(SetUserDetails({isNotificationsAllowed: false}));
            }


            /*check if we have a notification on localstorage, if yes read it and clear it at the same time*/
            let notificationData = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_DATA);
            AsyncStorage.removeItem(Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_DATA);
            if (notificationData) {
                Util.Functions.PushNotificationNavigation(JSON.parse(notificationData));
            }
        }
        appState.current = nextAppState;
    };

    //Handle user clicks on the screen to set last time action
    const panResponder = PanResponder.create({
        onStartShouldSetPanResponderCapture: () => resetInactivityTimeout(),
    });


    //Log user out in case of user open the application
    const logoutAction = () => {
        //check if the application open
        if (appState.current.match(/inactive|background/) === null) {
            setTimeout(() => {
                dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
            }, 500);

        }
    };

    const resetInactivityTimeout = () => {
        //set last time in async storage in case the user go to background
        try {
            AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.LAST_ACTION_TIME, JSON.stringify(new Date()));
        } catch (e) {
            console.log(e);
        }

        //used to check the timeout while the app is open
        if (timerId.current) {
            clearTimeout(timerId.current);
        }
        timerId.current = setTimeout(() => {
            logoutAction();
        }, Env.timeout);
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
            if (isDeviceLoggedIn === 'true') {
                loginStatus = LOGIN_STATUS.DEVICE_LOGGED_IN;
                //set device token in the header
                API.setHeaderData({deviceToken: deviceToken});
            } else {
                loginStatus = LOGIN_STATUS.DEVICE_NOT_REGISTERED;
            }
            setTimeout(() => {
                dispatch(SetLoginStatus(loginStatus));
            }, 3000);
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
        if ((type === 'dynamic' && Platform.OS === 'ios') || type === 'tab') {
            return <PrivateNavigation type={'tab'}/>;
        } else {
            return <PrivateNavigation type={'drawer'}/>;
        }
    };

    const initialRoute = (loginStat) => {
        if (loginStat === LOGIN_STATUS.DEVICE_NOT_REGISTERED) {
            if (showTourStatus.current === 'false') {
                return 'Registration';
            } else {
                return 'Tour';
            }
        }
        if (loginStat === LOGIN_STATUS.DEVICE_LOGGED_IN) {
            return 'LoginWithCamera';
        }
    };


    if (reduxState.LoginStatus === null || isAllowed === null) {
        return <Splashscreen/>;
    } else if (isAllowed === false) {
        return (<BlockedDevice/>);
    } else {
        return (
            <View style={{flex: 1}} {...panResponder.panHandlers}>
                <NavigationContainer ref={navigationRef}>
                    {
                        reduxState.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN ? navigationType('tab')
                            : <PublicNavigation initialRouteName={initialRoute(reduxState.LoginStatus)}/>
                    }
                </NavigationContainer>
                {reduxState.ShowComingSoon && <ComingSoon/>}
            </View>
        );

    }
};

export default MainRoutes;
