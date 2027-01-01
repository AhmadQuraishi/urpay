export const SET_INTERNET_CONNECTION_ACTION = 'set-internet-connection-actions';

export const SetInternetConnectionStatus = (
  status: 'connected' | 'disconnected',
) => {
  return {type: SET_INTERNET_CONNECTION_ACTION, payload: status};
};
