import {SET_IS_TABS_SHOW} from 'urpay/redux/redux.actions';

export const SetIsTabsShowing = (status: boolean) => {
  return {type: SET_IS_TABS_SHOW, payload: status};
};
