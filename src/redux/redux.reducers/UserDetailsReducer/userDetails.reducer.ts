import {SET_USER_DETAILS} from 'urpay/redux/redux.actions';
import {UserDetailsType} from 'urpay/redux/types';

const initialState: UserDetailsType = {};

function UserDetails(state = initialState, {type, payload}) {
  switch (type) {
    case SET_USER_DETAILS:
      return {...state, ...payload};
    default:
      return state;
  }
}

export default UserDetails;
