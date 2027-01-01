import {SET_SEND_GIFT, SET_SEND_STORE_GIFT} from 'urpay/redux/redux.actions';

const SendGift = (state = {}, {type, payload}) => {
  switch (type) {
    case SET_SEND_GIFT:
      return {...state, ...payload};
    default:
      return state;
  }
};

export const SendStoreGift = (state = {}, {type, payload}) => {
  switch (type) {
    case SET_SEND_STORE_GIFT:
      return {...state, ...payload};
    default:
      return state;
  }
};

export default SendGift;
