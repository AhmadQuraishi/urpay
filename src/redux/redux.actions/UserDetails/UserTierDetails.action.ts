import {SET_USER_TIER_DETAILS} from 'urpay/redux/redux.actions';

export const setUserTierDetails = (payload) => ({
  type: SET_USER_TIER_DETAILS,
  payload,
});
