// @flow
import * as React from 'react';
import {View, Platform, PermissionsAndroid, AppState} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-community/async-storage';
import messaging from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification';
import _ from 'lodash';
import Contacts from 'react-native-contacts';
import API from './api';
import type {ReducerTypes} from './redux/redux.reducers';
import {SetContactsListAction} from './redux/redux.actions/setContactsList';
import {Util} from './util';
import SetUserDetails from './redux/redux.actions/setUserDetails';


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

        Util.Functions.CheckNotificationPermission(false)
            .then((isAllowed) => {
                if (isAllowed === true) {
                    Util.Functions.ReadNotificationMessages();
                    dispatch(SetUserDetails({isNotificationAlertShowing: false, isNotificationsAllowed: true}));
                } else {
                    dispatch(SetUserDetails({isNotificationAlertShowing: true, isNotificationsAllowed: false}));
                }
            })
            .catch(e => {
                console.log(e);
            });

    }, []);

    /**
     * used to unsubscribe from FCM notification
     */
    React.useEffect(() => {
        return (Util.Functions.notificationHandler);
    }, [Util.Functions.notificationHandler]);

    /**
     * Get Contacts list and set them in the state
     */
    const checkContactsPermission = async () => {
        const isAuthorized = await Util.Functions.CheckContactsPermission(true);
    };


    return (
        props.children
    );
};
