/**
 * @format
 * @flow
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import messaging from '@react-native-firebase/messaging';
import {
  AppRegistry,
  DeviceEventEmitter,
  LogBox,
  Platform,
  UIManager,
} from 'react-native';
import {gestureHandlerRootHOC} from 'react-native-gesture-handler';
import PushNotification from 'react-native-push-notification';
import App from './App';
import {name as appName} from './app.json';
import API from './src/api';
import {SurveyTemplate} from './src/api/survey.types';
import {Util} from './src/util';
import branchIo from './src/util/branchIo';
import {
  generatePNPayload,
  handleWalletsManualPN,
} from 'src/util/notificationUtils';
import {URPAY_CHAT_ANDROID_CHANNEL_ID} from 'src/features/urpayContactsChat/constants';

if (__DEV__) {
  import('./ReactotronConfig').then(() => console.log('Reactotron Configured'));
  LogBox.ignoreLogs(['Warning: ...']); // Ignore log notification by message
  LogBox.ignoreAllLogs(); //Ignore all log notifications
}

if (Platform.OS === 'ios') {
  global.PaymentRequest = require('@rnw-community/react-native-payments').PaymentRequest;
}
if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

PushNotification.configure({
  // IOS ONLY (optional): default: all - Permissions to register.
  permissions: {
    alert: true,
    badge: true,
    sound: true,
  },

  // (required) Called when a remote is received or opened, or local notification is opened
  onNotification: async function (notification) {
    //check if the applicatin on the frontground, if yes then we are going to show local notification
    try {
      if (notification.userInteraction === true) {
        API.API_Calls.Notifications.notificationMessageStatus({
          NotificationMsgId: notification?.data?.Notification_ID,
          NotificationMsgDeliveryStatus: 'C',
        });
      }
    } catch (error) {
      console.error({notificationMessageStatusError: error});
    }
    try {
      //todo: remove the following if-block as foreground notification is handled in ReadNotificationMessages-onMessage function, the following will not execute.
      if (
        notification.foreground === true &&
        notification.userInteraction === false
      ) {
        //get notification payload id based on the action type
        const payloadId = Util.Functions.PushNotificationGetIdFromPayload(
          notification.data.Action,
          notification.data
        );
        //show local notification
        PushNotification.localNotification({
          id: `${new Date()}`,
          title: notification.title,
          message: notification.message,
          userInfo: {
            Action: notification.data.Action,
            id: payloadId,
            Notification_ID: notification?.data?.Notification_ID,
          },
        });
        return;
      }
      // notification.userInteraction === true &&
      //handle user click on the notification
      if (
        notification &&
        notification.data &&
        notification.userInteraction === true
      ) {
        //set action type in payload
        // const response =
        //   await API.API_Calls.Notifications.notificationMessageStatus({
        //     NotificationMsgId: notification.data.Notification_ID,
        //     NotificationMsgDeliveryStatus: 'C',
        //   });
        const payload = generatePNPayload(notification);

        /*check if we have id as part of data, if yes that means we are opening an local notification, else means
               we are opening a normal notification, notification comes while we are in the background*/

        if (
          [
            SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT,
            SurveyTemplate.CSAT_FOOD_PICKUP,
            SurveyTemplate.CSAT_MONEY_GRAM,
            SurveyTemplate.CSAT_W2W,
            SurveyTemplate.CSAT_CARD_PAYMENT,
          ].includes(payload.action) ||
          payload.action?.startsWith('survey_')
        ) {
          payload.extra = {
            foodPickupOrderId: notification.data.foodPickupOrderId,
            partyId: notification.data.partyId,
            groupId: notification.data.groupId,
            expenseId: notification.data.expenseId,
            templateId: notification.data['survey-template'],
            templateEnabled: notification.data.templateEnabled,
          };
        }
        /*check if we are on the foreground then we are going to show the notification directly
         * else we are going to save it in localstorage to be read after we open the application*/
        if (
          notification.foreground === true &&
          notification.userInteraction === true
        ) {
          await Util.Functions.PushNotificationNavigation(payload);
        } else {
          await AsyncStorage.setItem(
            Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_DATA,
            JSON.stringify(payload)
          );
        }
      }
    } catch (e) {
      console.error('onNotification', e);
    }
    // (required) Called when a remote is received or opened, or local notification is opened
    notification.finish(PushNotificationIOS.FetchResult.NoData);
  },

  // Should the initial notification be popped automatically
  // default: true
  popInitialNotification: true,
  requestPermissions: false,
});

PushNotification.createChannel(
  {
    channelId: 'default', // (required)
    channelName: 'all', // (required)
    channelDescription:
      'A custom channel to categorise your custom notifications', // (optional) default: undefined.
    importance: 5, // (optional) default: 4\. Int value of the Android notification importance
    vibrate: true, // (optional) default: true. Creates the default vibration patten if true.
    timeoutAfter: 10000,
  },
  (created) => console.log(`createChannel returned '${created}'`) // (optional) callback returns whether the channel was created, false means it already existed.
);

// Chat gets a dedicated channel so a user can silence chat from the Android
// system settings without silencing transaction notifications on `default`.
PushNotification.createChannel(
  {
    channelId: URPAY_CHAT_ANDROID_CHANNEL_ID,
    channelName: 'Chat messages',
    channelDescription: 'New messages from your urpay contacts',
    importance: 4,
    vibrate: true,
  },
  (created) => console.log(`createChannel chat returned '${created}'`)
);
messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  const payload = {
    action: remoteMessage?.data.Action ?? remoteMessage?.data.action,
    data: remoteMessage.data,
  };
  handleWalletsManualPN(remoteMessage);
  //todo: remove the following if-block as setBackgroundMessageHandler does not have a key called userInteraction, so if-condition will never be true
  if (
    remoteMessage &&
    remoteMessage.data &&
    (remoteMessage.userInteraction === 1 ||
      remoteMessage.userInteraction === true)
  ) {
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.Nafath_Success, payload);
    await Util.Functions.PushNotificationNavigation(payload);
  }
});

branchIo?.initializeBranchInviteID?.();

AppRegistry.registerComponent(appName, () => gestureHandlerRootHOC(App));
