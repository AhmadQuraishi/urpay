import {SET_RULES} from 'urpay/redux/redux.actions';

function Rules(state = null, {type, payload}) {
  switch (type) {
    case SET_RULES:
      return payload;
    default:
      return state;
  }
}

export default Rules;
