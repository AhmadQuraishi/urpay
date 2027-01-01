// @flow
export const SET_MARKETPLACE_SELECTED_TAB_ACTION =
  'set-marketplace-selected-tab';

function SetMarketplace(selectedTab: string): {type: string, payload: any} {
  return {type: SET_MARKETPLACE_SELECTED_TAB_ACTION, payload: selectedTab};
}

export default SetMarketplace;
