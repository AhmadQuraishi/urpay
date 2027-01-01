import {SET_IS_PRIVACY_CONSENT_GIVEN} from 'urpay/redux/redux.actions';

export const setIsPrivacyConsent = (payload: boolean) => ({
  type: SET_IS_PRIVACY_CONSENT_GIVEN,
  payload,
});
