import {SET_NOTIFICATION_ALERT} from 'urpay/redux/redux.actions';

export const setNotificationAlert = (payload) => ({
  type: SET_NOTIFICATION_ALERT,
  payload,
});
