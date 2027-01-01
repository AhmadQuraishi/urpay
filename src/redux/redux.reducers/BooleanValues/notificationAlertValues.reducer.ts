import {SET_NOTIFICATION_ALERT} from 'urpay/redux/redux.actions';
import {UserNotificationAlertType} from 'urpay/redux/types';

const initialState: UserNotificationAlertType = {
  isNotificationAlertShowing: false,
  isNotificationsAllowed: false,
};
const NotificationAlert = (state = initialState, {type, payload}) => {
  switch (type) {
    case SET_NOTIFICATION_ALERT:
      return {...state, ...payload};
    default:
      return state;
  }
};

export default NotificationAlert;
