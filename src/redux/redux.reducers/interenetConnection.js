import {SET_INTERNET_CONNECTION_ACTION} from '../redux.actions/setInternetConnectionStatus';

function InternetConnectionStatus(state = true, action) {
  if (action.type === SET_INTERNET_CONNECTION_ACTION) {
    return action.payload;
  }
  return state;
}

export default InternetConnectionStatus;
