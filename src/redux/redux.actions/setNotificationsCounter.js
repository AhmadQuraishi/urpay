import {SET_NOTIFICATIONS_COUNTER_ACTION} from 'urpay/redux/redux.actions';

/**
 * Set notifications counter, will be used whenever we need to update the notification counter.
 * @param userDetails
 *
 * @function
 */
const SetNotificationsCounter = (counter: number) => {
  return {type: SET_NOTIFICATIONS_COUNTER_ACTION, payload: counter};
};

export {SetNotificationsCounter};
export default SetNotificationsCounter;
