import {SET_LOYALTY_DETAILS} from 'urpay/redux/redux.actions';

export const setLoyaltyDetails = (payload: string) => ({
  type: SET_LOYALTY_DETAILS,
  payload,
});
