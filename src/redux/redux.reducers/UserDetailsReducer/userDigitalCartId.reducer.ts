import {SET_USER_DIGITAL_CARD_ID} from 'urpay/redux/redux.actions';

const initialState: string = '';

const UserDigitalCartId = (state = initialState, {type, payload}) => {
  switch (type) {
    case SET_USER_DIGITAL_CARD_ID:
      return payload;
    default:
      return state;
  }
};

export default UserDigitalCartId;
