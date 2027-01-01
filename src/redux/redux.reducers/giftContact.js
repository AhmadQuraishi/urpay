import {SET_SEND_GIFT_CONTACT} from 'urpay/redux/redux.actions';

const GiftContact = (state = null, action) => {
  switch (action.type) {
    case SET_SEND_GIFT_CONTACT:
      return {...state, ...action.payload};
    default:
      return state;
  }
};

export default GiftContact;
