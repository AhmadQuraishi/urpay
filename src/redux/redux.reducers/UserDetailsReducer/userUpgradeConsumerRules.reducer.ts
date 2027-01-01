import _ from 'lodash';
import {UpgradeConsumerRulesType} from 'urpay/api';
import {SET_USER_UPGRADE_CONSUMER_RULES} from 'urpay/redux/redux.actions';

const initialState: UpgradeConsumerRulesType = {
  requiresNafath: false,
  requiresTahakook: false,
  hasPendingLinkToFamilyRequest: false,
  isVerifiedByProspect: false,
  mobileNumber: '',
  requiresParentVerification: false,
  hasPendingMobileChangeRequest: false,
  familyLinkPendingRequestCategory: 'URPAY_LINK_TO_FAMILY',
};

const UserUpgradeConsumerRules = (state = initialState, {type, payload}) => {
  switch (type) {
    case SET_USER_UPGRADE_CONSUMER_RULES:
      return _.isEqual(state, payload) ? state : payload;
    default:
      return state;
  }
};

export default UserUpgradeConsumerRules;
