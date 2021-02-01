// @flow

import * as React from 'react';
import {Platform, PanResponder, View, AppState} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import PublicNavigation from './routes.public';
import {NavigationContainer} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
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

const MainRoutes = (props) => {
    const reduxState: ReducerTypes = useSelector((state) => state);
    const dispatch = useDispatch();
    const showTourStatus = React.useRef(null);
    const appState = React.useRef(AppState.currentState);
    const isLoggedOut = React.useRef(false);
    let timerId = false;


    React.useEffect(() => {
        getAsyncStorageData();
        AppState.addEventListener('change', _handleAppStateChange);

        return () => {
            AppState.removeEventListener('change', _handleAppStateChange);
        };
        //that mean the user is logged in before
    }, []);


    React.useEffect(() => {
        // if (Platform.OS == 'android') {
        //     BackgroundTimer.clearTimeout(timerId);
        // }
        // resetInactivityTimeout();

        //that mean the user is logged in before
    }, [reduxState.LoginStatus]);

    const _handleAppStateChange = async (nextAppState) => {
        if (
            appState.current.match(/inactive|background/) &&
            nextAppState === 'active') {
            console.log('App has come to the foreground!');

            //Check if notification is enabled to set the state
            const isNotificationAllowed = await Util.Functions.CheckNotificationPermission(false);
            if (isNotificationAllowed === true) {
                dispatch(SetUserDetails({isNotificationAlertShowing: false, isNotificationsAllowed: true}));
            }else{
                dispatch(SetUserDetails({ isNotificationsAllowed: false}));
            }
            // if (isLoggedOut.current === true) {
            //     dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
            // }

        }
        appState.current = nextAppState;
        isLoggedOut.current = false;

    };

    const logout = () => {
        isLoggedOut.current = true;
    };

    const panResponder =
        PanResponder.create({
            onStartShouldSetPanResponder: () => {
                resetInactivityTimeout();
            },
            onStartShouldSetPanResponderCapture: () => resetInactivityTimeout(),

        });


    const resetInactivityTimeout = () => {
        if (reduxState.LoginStatus == LOGIN_STATUS.USER_LOGGED_IN) {
            if (Platform.OS == 'android') {

                BackgroundTimer.clearTimeout(timerId);
                timerId = BackgroundTimer.setTimeout(() => {
                    // this will be executed once after 10 seconds
                    // even when app is the the background
                    dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
                    logout();
                }, 5 * 60 * 1000);

// Cancel the timeout if necessary

            } else {

                BackgroundTimer.start();
                BackgroundTimer.clearTimeout(timerId);
                timerId = BackgroundTimer.setTimeout(() => {
                    // this will be executed once after 10 seconds
                    // even when app is the the background
                    dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
                    console.log('tac');
                    logout();
                }, 5 * 60 * 1000);
                BackgroundTimer.stop();
            }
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

    if (reduxState.LoginStatus === null) {
        return <Splashscreen/>;
    } else {
        return (
            <View style={{flex: 1}}>
                <NavigationContainer>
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
