import {SET_IS_TABS_TRANSPARENT} from 'urpay/redux/redux.actions';

const IsTabsTabsTransparent = (state = false, {type, payload}) => {
  switch (type) {
    case SET_IS_TABS_TRANSPARENT:
      return payload;
    default:
      return state;
  }
};

export default IsTabsTabsTransparent;
