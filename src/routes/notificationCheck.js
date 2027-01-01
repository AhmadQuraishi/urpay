// @flow
import * as React from 'react';
import {View} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Util} from 'urpay/utils';
import {useFocusEffect} from '@react-navigation/native';

type Props = {};
export const NotificationCheck = (props: Props): React.Node => {
  useFocusEffect(
    React.useCallback(() => {
      checkNotification();
    }, [])
  );

  const checkNotification = async () => {
    try {
      let notificationData = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_DATA
      );

      if (notificationData && Util.Functions.isLoggedIn() === true) {
        Util.Functions.PushNotificationNavigation(JSON.parse(notificationData));

        AsyncStorage.removeItem(
          Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_DATA
        );
      }
    } catch (e) {
      console.log({checkNotificationError: e, message: e?.message});
    }
  };
  return null;
};
