import {SET_SEND_GIFT_CONTACT} from 'urpay/redux/redux.actions';

export const SetSendGiftContactAction = (contact) => {
  return {type: SET_SEND_GIFT_CONTACT, payload: contact};
};
