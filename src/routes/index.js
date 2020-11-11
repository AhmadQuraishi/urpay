// @flow

import * as React from 'react';
import {View, ActivityIndicator, Platform} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import PublicNavigation from './routes.public';
import {NavigationContainer} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {LOGIN_STATUS, SetLoginStatus} from '../redux/redux.actions/setLoginStatus';
import PrivateNavigation from './routes.private';
import {log} from 'react-native-reanimated';
import {Splashscreen} from '../components/Splashscreen';
import {AppStyles} from '../App.style';
import axios from 'axios';
import {Util} from "../util";

const MainRoutes = (props) => {
    const {LoginStatus} = useSelector((state) => state);
    const dispatch = useDispatch();

    React.useEffect(() => {
        getAsyncStorageData();
        //that mean the user is logged in before
    }, []);

    const getAsyncStorageData = async () => {
        try {
            const [token, isDeviceLoggedIn] = await Promise.all([
                AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.SECURITY_TOKEN),
                AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.IS_LOGGED_IN),
            ]);

            if (isDeviceLoggedIn === 'true') {
                dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
            } else {
                dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_NOT_REGISTERED));
            }
        } catch (e) {
            Util.Functions.Logging(e, "error");
        }
    }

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
            return 'Tour';
        }
        if (loginStat === LOGIN_STATUS.DEVICE_LOGGED_IN) {
            return 'LoginWithCamera';
        }
    };

    if (LoginStatus === null) {
        return <Splashscreen/>;
    } else {
        return (
            <NavigationContainer>
                {
                    LoginStatus === LOGIN_STATUS.USER_LOGGED_IN ? navigationType('dynamic')
                        : <PublicNavigation initialRouteName={initialRoute(LoginStatus)}/>
                }
            </NavigationContainer>
        );
    }
};

export default MainRoutes;
