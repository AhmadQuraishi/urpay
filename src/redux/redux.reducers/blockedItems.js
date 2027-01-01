import {SET_BLOCKED_ITEM_ACTION} from 'urpay/redux/redux.actions';

function BlockedItems(state = null, {type, payload}) {
  switch (type) {
    case SET_BLOCKED_ITEM_ACTION:
      return payload;
    default:
      return state;
  }
}

export default BlockedItems;
