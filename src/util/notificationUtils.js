//@flow
import {Util} from 'src/util/index';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Payload = {
  action?: string,
  data?: Object,
  id?: string | number,
  extra?: Object,
};

export const generatePNPayload = (notification: Object): Payload => {
  const payload: Payload = {
    action: notification.data.Action ?? notification.data.action,
    data: notification.data,
  };
  if (notification.data.id) {
    payload.id = notification.data.id;
  } else {
    payload.id = Util.Functions.PushNotificationGetIdFromPayload(
      notification.data.Action,
      notification.data
    );
  }
  return payload;
};

export const handleWalletsManualPN = async (notification: Object) => {
  try {
    //take action even if user does not click on notification
    if (notification?.data?.Action === 'ADD_MANUAL_CARD_PROVISION') {
      const payload = generatePNPayload(notification);
      if (notification.foreground && Util.Functions.isLoggedIn()) {
        await Util.Functions.PushNotificationNavigation(payload);
      } else {
        AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.NOTIFICATION_DATA,
          JSON.stringify(payload)
        );
      }
    }
  } catch (e) {
    console.error({handleWalletsManualPN: e, message: e?.message});
  }
};
