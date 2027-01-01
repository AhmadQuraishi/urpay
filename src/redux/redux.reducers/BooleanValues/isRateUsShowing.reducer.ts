import {SET_IS_RATE_US_SHOWING} from 'urpay/redux/redux.actions';

function IsRateUsShowing(state: boolean = true, {type, payload}) {
  switch (type) {
    case SET_IS_RATE_US_SHOWING:
      return payload;
    default:
      return state;
  }
}

export default IsRateUsShowing;
