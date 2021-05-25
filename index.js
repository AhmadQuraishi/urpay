/**
 * @format
 */

import {AppRegistry, AppState, Platform, UIManager} from 'react-native';
import {gestureHandlerRootHOC} from 'react-native-gesture-handler';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import AsyncStorage from '@react-native-community/async-storage';
import PushNotification from 'react-native-push-notification';
import App from './App';
import {Util} from './src/util';
import {name as appName} from './app.json';

if (Platform.OS === 'ios') {
    global.PaymentRequest = require('react-native-payments').PaymentRequest;
}

if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
}

PushNotification.configure({

    // IOS ONLY (optional): default: all - Permissions to register.
    permissions: {
        alert: true,
        badge: true,
        sound: true,
    },

    // (required) Called when a remote is received or opened, or local notification is opened
    onNotification: function (notification) {
        //check if the applicatin on the frontground, if yes then we are going to show local notification
        if (notification.foreground === true && notification.userInteraction === false) {
            //get notification payload id based on the action type
            const payloadId = Util.Functions.PushNotificationGetIdFromPayload(notification.data.Action, notification.data);
            //show local notification
            PushNotification.localNotification({
                id: `${new Date()}`,
                title: notification.title,
                message: notification.message,
                userInfo: {Action: notification.data.Action, id: payloadId},
            });
        }

        //handle user click on the notification
        if (notification && notification.userInteraction === true && notification.data) {
            //set action type in payload
            const payload = {action: notification.data.Action};
            /*check if we have id as part of data, if yes that means we are opening an local notification, else means
             we are opening a normal notification, notification comes while we are in the background*/
            if (notification.data.id) {
                payload.id = notification.data.id;
            } else {
                const payloadId = Util.Functions.PushNotificationGetIdFromPayload(notification.data.Action, notification.data);
                payload.id = payloadId;
            }


            /*check if we are on the foreground then we are going to show the notification directly
            * else we are going to save it in localstorage to be read after we open the application*/
            if (notification.foreground === true) {
                Util.Functions.PushNotificationNavigation(payload);
            } else {
                AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_DATA, JSON.stringify(payload));
            }
        }

        // (required) Called when a remote is received or opened, or local notification is opened
        notification.finish(PushNotificationIOS.FetchResult.NoData);
    },


    // Should the initial notification be popped automatically
    // default: true
    popInitialNotification: true,
    requestPermissions: false,
});

AppRegistry.registerComponent(appName, () => gestureHandlerRootHOC(App));
