import {SET_ACTIVE_CAMPAIGN} from 'urpay/redux/redux.actions/MainActions';

export const setActiveCampaign = (campaignId) => ({
  type: SET_ACTIVE_CAMPAIGN,
  payload: campaignId,
});
