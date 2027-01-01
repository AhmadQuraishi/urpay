import {SET_FAMILY_PERMISSIONS} from 'urpay/redux/redux.actions';

export const setFamilyPermission = (payload) => ({
  type: SET_FAMILY_PERMISSIONS,
  payload,
});
