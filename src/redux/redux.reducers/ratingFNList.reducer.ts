import {SET_RATING_FN} from 'urpay/redux/redux.actions';

function RatingFNList(state = [], {type, payload}) {
  switch (type) {
    case SET_RATING_FN:
      return payload;
    default:
      return state;
  }
}

export default RatingFNList;
