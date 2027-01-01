import {SET_USER_DIGITAL_CARD_ID} from 'urpay/redux/redux.actions';

export const setUserDigitalCartId = (payload: string) => ({
  type: SET_USER_DIGITAL_CARD_ID,
  payload,
});
