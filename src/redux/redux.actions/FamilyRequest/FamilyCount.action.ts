import {SET_FAMILY_COUNT} from 'urpay/redux/redux.actions';

export const setFamilyCount = (payload: {count: number; source: string}) => ({
  type: SET_FAMILY_COUNT,
  payload,
});
