import {
  SET_ACCOUNT_PARENT_VERIFICATION,
  CLEAR_ACCOUNT_PARENT_VERIFICATION,
} from 'urpay/redux/redux.actions';
import {AccountParentVerificationType} from 'urpay/redux/types';

export function SetAccountParentVerification(
  payload: AccountParentVerificationType
): {
  type: string;
  payload: Partial<AccountParentVerificationType>;
} {
  return {type: SET_ACCOUNT_PARENT_VERIFICATION, payload: {...payload}};
}

export function ClearAccountParentVerification(): {
  type: string;
} {
  return {
    type: CLEAR_ACCOUNT_PARENT_VERIFICATION,
  };
}
