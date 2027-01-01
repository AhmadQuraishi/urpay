import {SET_LOYALTY_DETAILS} from 'urpay/redux/redux.actions';

const initialState = null;

const LoyaltyDetails = (state = initialState, {type, payload}) => {
  switch (type) {
    case SET_LOYALTY_DETAILS:
      return payload;
    default:
      return state;
  }
};

export default LoyaltyDetails;
