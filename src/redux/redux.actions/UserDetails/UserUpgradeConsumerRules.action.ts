import {UpgradeConsumerRulesType} from 'urpay/api';
import {SET_USER_UPGRADE_CONSUMER_RULES} from 'urpay/redux/redux.actions';
import AppContext, {USER_UPGRADE_CONSUMER_RULES} from 'urpay/utils/AppContext';

export const setUserUpgradeConsumerRules = (
  payload: UpgradeConsumerRulesType
) => {
  AppContext.put(USER_UPGRADE_CONSUMER_RULES, payload, true, true);
  return {
    type: SET_USER_UPGRADE_CONSUMER_RULES,
    payload,
  };
};
