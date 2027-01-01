import {SET_ACTIVE_CAMPAIGN} from 'src/redux/redux.actions';

const activeCampaignReducer = (state = null, action) => {
  switch (action.type) {
    case SET_ACTIVE_CAMPAIGN:
      console.log('Setting campaignId:', action.payload);
      return action.payload;
    default:
      return state;
  }
};

export default activeCampaignReducer;
