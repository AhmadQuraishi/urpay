import {SET_USER_LOCATION_DATA} from 'urpay/redux/redux.actions';
import {UserLocationType} from 'urpay/redux/types';

const initialState: UserLocationType = {lat: '0', long: '0'};

const UserLocation = (state = initialState, {type, payload}) => {
  switch (type) {
    case SET_USER_LOCATION_DATA:
      return payload;
    default:
      return state;
  }
};

export default UserLocation;
