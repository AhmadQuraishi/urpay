import {SET_IS_MINI_DASHBOARD} from 'urpay/redux/redux.actions';

export const SetIsMiniDashboard = (status: boolean) => ({
  type: SET_IS_MINI_DASHBOARD,
  payload: status,
});
