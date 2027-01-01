import {SET_SAVED_CARDS} from 'urpay/redux/redux.actions';

const initialState = [];

function SavedCards(state = initialState, {type, payload = []}) {
  switch (type) {
    case SET_SAVED_CARDS:
      return payload;
    default:
      return state;
  }
}

export default SavedCards;
