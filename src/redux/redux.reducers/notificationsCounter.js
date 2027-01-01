import {SET_NOTIFICATIONS_COUNTER_ACTION} from 'urpay/redux/redux.actions';

function NotificationsCounter(state = null, {type, payload}) {
  switch (type) {
    case SET_NOTIFICATIONS_COUNTER_ACTION:
      return payload;
    default:
      return state;
  }
}

export default NotificationsCounter;
