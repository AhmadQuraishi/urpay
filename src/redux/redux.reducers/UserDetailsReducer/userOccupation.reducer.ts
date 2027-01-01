import {SET_USER_OCCUPATION} from 'urpay/redux/redux.actions';

const initialState: String = '';

const UserOccupation = (state = initialState, {type, payload}) => {
  switch (type) {
    case SET_USER_OCCUPATION:
      return payload;
    default:
      return state;
  }
};

export default UserOccupation;
