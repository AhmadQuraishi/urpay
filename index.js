/**
 * @format
 */

import {AppRegistry, Platform} from 'react-native';
import {gestureHandlerRootHOC} from 'react-native-gesture-handler';
import App from './App';
import {name as appName} from './app.json';

if (Platform.OS === 'ios') {
    global.PaymentRequest = require('react-native-payments').PaymentRequest;
}

AppRegistry.registerComponent(appName, () => gestureHandlerRootHOC(App));
