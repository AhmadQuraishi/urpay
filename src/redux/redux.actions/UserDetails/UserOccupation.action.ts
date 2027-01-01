import {SET_USER_OCCUPATION} from 'urpay/redux/redux.actions';

export const setUserOccupation = (payload: string) => ({
  type: SET_USER_OCCUPATION,
  payload,
});
