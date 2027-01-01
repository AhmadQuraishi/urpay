import {SET_TOAST_ACTION, CLEAR_TOAST_ACTION} from 'urpay/redux/redux.actions';
import AppContext from 'urpay/utils/AppContext';

const Toast = (state = null, {type, payload}) => {
  if (AppContext.isCurrentRouteDashboard()) return null;
  switch (type) {
    case SET_TOAST_ACTION:
      return payload;
    case CLEAR_TOAST_ACTION:
      return null;
    default:
      return state;
  }
};

export default Toast;
