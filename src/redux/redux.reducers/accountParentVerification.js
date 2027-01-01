import {
  CLEAR_ACCOUNT_PARENT_VERIFICATION,
  SET_ACCOUNT_PARENT_VERIFICATION,
} from 'urpay/redux/redux.actions';
import type {AccountParentVerificationType} from 'urpay/redux/types';

const initialState: AccountParentVerificationType = {
  submitting: false,
  activeStep: 0,
  numberOfSteps: 2,
  name: '',
  phoneNumber: '',
  parentNationalID: '',
  parentPoiType: '',
  isARB: false,
};

function AccountParentVerification(
  state: AccountParentVerificationType = initialState,
  {type, payload},
) {
  switch (type) {
    case SET_ACCOUNT_PARENT_VERIFICATION:
      return {...state, ...payload};
    case CLEAR_ACCOUNT_PARENT_VERIFICATION:
      return state;
    default:
      return state;
  }
}
export default AccountParentVerification;
