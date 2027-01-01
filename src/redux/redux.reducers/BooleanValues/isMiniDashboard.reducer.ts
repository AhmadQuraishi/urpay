import {SET_IS_MINI_DASHBOARD} from 'urpay/redux/redux.actions';

function IsMiniDashboard(state = true, {type, payload}) {
  switch (type) {
    case SET_IS_MINI_DASHBOARD:
      return payload;
    default:
      return state;
  }
}

export default IsMiniDashboard;
