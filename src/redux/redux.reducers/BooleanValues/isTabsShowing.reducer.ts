import {SET_IS_TABS_SHOW} from 'urpay/redux/redux.actions';

function IsTabsShowing(state = true, {type, payload}) {
  switch (type) {
    case SET_IS_TABS_SHOW:
      return payload;
    default:
      return state;
  }
}

export default IsTabsShowing;
