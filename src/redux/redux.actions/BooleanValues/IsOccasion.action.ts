import {SET_IS_OCCASION} from 'urpay/redux/redux.actions';

export const setIsOccasion = (payload: boolean) => ({
  type: SET_IS_OCCASION,
  payload,
});
