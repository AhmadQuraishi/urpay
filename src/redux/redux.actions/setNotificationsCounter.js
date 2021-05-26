// @flow
export const SET_NOTIFICATIONS_COUNTER_ACTION =
  'set-notifications-counter-action';

/**
 * Set notifications counter, will be used whenever we need to update the notification counter.
 * @param userDetails
 *
 * @constructor
 */
function SetNotificationsCounter(
  counter: number,
): {type: string, payload: any} {
  return {type: SET_NOTIFICATIONS_COUNTER_ACTION, payload: counter};
}

export default SetNotificationsCounter;
