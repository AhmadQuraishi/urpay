import {SET_INTERNET_CONNECTION_ACTION} from 'urpay/redux/redux.actions';

function InternetConnectionStatus(state = true, {type, payload}) {
  switch (type) {
    case SET_INTERNET_CONNECTION_ACTION:
      return payload;
    default:
      return state;
  }
}

export default InternetConnectionStatus;
