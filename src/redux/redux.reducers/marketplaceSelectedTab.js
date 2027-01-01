import {SET_MARKETPLACE_SELECTED_TAB_ACTION} from 'urpay/redux/redux.actions';

function MarketplaceSelectedTab(state = null, action) {
  if (action.type === SET_MARKETPLACE_SELECTED_TAB_ACTION) {
    return action.payload;
  }
  return state;
}

export default MarketplaceSelectedTab;
