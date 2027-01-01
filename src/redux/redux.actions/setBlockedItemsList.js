import {SET_BLOCKED_ITEM_ACTION} from 'urpay/redux/redux.actions';

export const DISABLED_TYPE = {
  HIDDEN: 'hidden', //hide the nav item/ component / container
  DISABLED: 'disabled', //disable the nav item/ component / container
  DISABLED_WITH_MESSAGE: 'disabledWithMessage', //show the item but show a popup message when clicked
};

export function SetBlockedItemsList(blockedItemsList) {
  return {type: SET_BLOCKED_ITEM_ACTION, payload: blockedItemsList};
}
