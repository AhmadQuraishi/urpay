import {SET_COMING_SOON} from 'urpay/redux/redux.actions';

function ShowComingSoon(state = false, {type, payload}) {
  switch (type) {
    case SET_COMING_SOON:
      return payload;
    default:
      return state;
  }
}

export default ShowComingSoon;
