import {SET_NOTIFICATIONS_COUNTER_ACTION} from '../redux.actions/setNotificationsCounter';

function NotificationsCounter(state = null, action) {
    if (action.type === SET_NOTIFICATIONS_COUNTER_ACTION) {
        return (action.payload);
    }
    return state;

}

export default NotificationsCounter
