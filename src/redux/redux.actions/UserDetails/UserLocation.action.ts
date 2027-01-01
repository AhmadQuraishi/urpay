import {UserLocationType} from 'urpay/redux/types';
import {SET_USER_LOCATION_DATA} from 'urpay/redux/redux.actions';

export const setUserLocation = (payload: UserLocationType) => ({
  type: SET_USER_LOCATION_DATA,
  payload,
});
