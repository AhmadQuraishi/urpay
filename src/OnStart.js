// @flow
import * as React from 'react';
import {View, Platform, AppState} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-community/async-storage';
import messaging from '@react-native-firebase/messaging';
import _ from 'lodash';
import Contacts from 'react-native-contacts';
import API from './api';
import type {ReducerTypes} from './redux/redux.reducers';
import {SetContactsListAction} from './redux/redux.actions/setContactsList';
import {Util} from './util';


type Props = {};
/**
 * this component will be called once the application start
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
export const OnStart = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const appState = React.useRef(AppState.currentState);

    React.useEffect(() => {
        let pushNotificationVar;
        checkContactsPermission();
        requestNotificationsUserPermission()
            .then((result) => {
                if (result === true) {
                    pushNotificationVar = readNotificationMessage();
                }
            });
        return pushNotificationVar;
    }, []);

    React.useEffect(() => {
        try {
            AppState.addListener('appStateDidChange', handleAppStateChange);
            return (() => {
                AppState.removeEventListener('appStateDidChange', handleAppStateChange);
            });
        } catch (e) {
            console.log(e);
        }
    }, []);

    /**
     * used to check if the application come from background to foreground and vise versa
     */
    const handleAppStateChange = (nextAppState) => {
        const nextState = nextAppState.app_state;
        if (
            appState.current.match(/inactive|background/) &&
            nextState === 'active'
        ) {
            console.log('App has come to the foreground!');
        }
        appState.current = nextState;
    };

    /**
     * Get Contacts list and set them in the state
     */
    const checkContactsPermission = async () => {
        const isAuthorized = await Util.Functions.CheckContactsPermission(true);
    };



    /**
     * ask user for notification permission
     * @returns {Promise<void>}
     */
    const requestNotificationsUserPermission = async () => {
        return new Promise(async (resolve) => {
            const authStatus = await messaging().requestPermission();
            const enabled =
                authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
                authStatus === messaging.AuthorizationStatus.PROVISIONAL;

            if (enabled) {
                resolve(true);
            } else {
                resolve(false);
            }
        });
    };

    /**
     * read push notification and do some processing
     * @returns {() => void}
     */
    const readNotificationMessage = () => {
        const unsubscribe = messaging().onMessage(async remoteMessage => {
            Util.Functions.Alert('Notification', JSON.stringify(remoteMessage), '3', 'Done', 'Failed', (x, isSuccess) => {
                return true;
            });
        });

        return unsubscribe;
    };


    return (
        props.children
    );
};
