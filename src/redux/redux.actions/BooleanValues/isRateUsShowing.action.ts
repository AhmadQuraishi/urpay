import {SET_IS_RATE_US_SHOWING} from 'urpay/redux/redux.actions';

export const SetIsRateUsShowing = (status: boolean) => ({
  type: SET_IS_RATE_US_SHOWING,
  payload: status,
});
