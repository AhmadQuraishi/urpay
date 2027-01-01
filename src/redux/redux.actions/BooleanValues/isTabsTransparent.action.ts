import {SET_IS_TABS_TRANSPARENT} from 'urpay/redux/redux.actions';

export const SetIsTabsTransparent = (status: boolean) => {
  return {type: SET_IS_TABS_TRANSPARENT, payload: status};
};
