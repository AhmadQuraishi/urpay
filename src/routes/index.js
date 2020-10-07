import * as React from 'react';
import {View, ActivityIndicator, Platform} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import PublicNavigation from "./routes.public";
import {NavigationContainer} from "@react-navigation/native";
import {useDispatch, useSelector} from "react-redux";
import {LOGIN_STATUS, SetLoginStatus} from "../redux.actions/setLoginStatus";
import PrivateNavigation from "./routes.private";
import {log} from "react-native-reanimated";

const MainRoutes = (props) => {
    const {LoginStatus} = useSelector(state => state);
    const dispatch = useDispatch();

    React.useEffect(() => {

        //that mean the user is logged in before
        AsyncStorage.getItem('mobile')
            .then(mobile => {
                console.log('yyyyyy', mobile);
                if (mobile) {
                    dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
                } else {
                    dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_NOT_REGISTERED));
                }

            })
            .catch(e => {
                console.log(e);
            })
    }, []);

    /**
     * render navigation based on OS or based on specific type
     * we can show navigation as tab or drawer
     * @param type
     * @returns {JSX.Element}
     */
    const navigationType = (type: 'dynamic' | 'tab' | 'drawer'): * => {
        if ((type === 'dynamic' && Platform.OS === 'ios') || type === 'tab') {
            return (
                <PrivateNavigation type={'tab'}/>
            )
        } else {
            return (
                <PrivateNavigation type={'drawer'}/>
            )
        }
    }

    const initialRoute = (loginStat) => {
        if (loginStat === LOGIN_STATUS.DEVICE_NOT_REGISTERED) {
            return ('Tour');
        }
        if (loginStat === LOGIN_STATUS.DEVICE_LOGGED_IN) {
            return ('LoginWithCamera');
        }
    }

    if (LoginStatus === null) {
        return (<ActivityIndicator/>)
    } else {
        return (
            <NavigationContainer>
                {
                    LoginStatus === LOGIN_STATUS.USER_LOGGED_IN ? navigationType('dynamic') :
                        <PublicNavigation initialRouteName={initialRoute(LoginStatus)}/>
                }
            </NavigationContainer>
        )
    }

}

export default MainRoutes
