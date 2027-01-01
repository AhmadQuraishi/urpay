import {SET_USER_TIER_DETAILS} from 'urpay/redux/redux.actions';
import {UserTierDetailsType} from 'urpay/redux/types';

const initialState: UserTierDetailsType = {
  allowedTransactionGroups: [],
  allowedTransactionRequestTypes: [],
  code: '',
  scription: {},
  id: '',
  comingMonthlyLimit: 0,
  outgoingDailyLimit: 0,
  outgoingMonthlyLimit: 0,
};

const UserTierDetails = (state = initialState, {type, payload}) => {
  switch (type) {
    case SET_USER_TIER_DETAILS:
      return payload;
    default:
      return state;
  }
};

export default UserTierDetails;
