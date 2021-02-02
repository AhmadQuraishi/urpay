/**
 * @format
 */

import {AppRegistry, Platform} from 'react-native';
import {gestureHandlerRootHOC} from 'react-native-gesture-handler';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import PushNotification from 'react-native-push-notification';
import App from './App';
import {name as appName} from './app.json';

if (Platform.OS === 'ios') {
    global.PaymentRequest = require('react-native-payments').PaymentRequest;
}

PushNotification.configure({

    // IOS ONLY (optional): default: all - Permissions to register.
    permissions: {
        alert: true,
        badge: true,
        sound: true,
    },

    // Should the initial notification be popped automatically
    // default: true
    popInitialNotification: true,
    requestPermissions: false,
});

AppRegistry.registerComponent(appName, () => gestureHandlerRootHOC(App));
