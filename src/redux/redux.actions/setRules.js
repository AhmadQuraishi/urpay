import type {UpgradeConsumerRulesType} from '../../api/consumerMng.types';

export const SET_RULES = 'set-rules';

export const SetRules = (payload: UpgradeConsumerRulesType | null) => {
  return {type: SET_RULES, payload: payload};
};
