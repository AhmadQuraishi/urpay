import {Util} from 'urpay/utils';
import {SET_THEME} from 'urpay/redux/redux.actions';

const initialTheme = Util?.Themes?.calculateTheme();

function Theme(state = initialTheme, {type, payload}) {
  switch (type) {
    case SET_THEME:
      return payload;
    default:
      return state;
  }
}

export default Theme;
