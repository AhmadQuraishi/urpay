import {
  SET_USER_CONSENT_DETAILS,
  SET_ALL_USER_CONSENTS,
} from 'urpay/redux/redux.actions';
import {UserConsentType} from 'urpay/redux/types';

export const setUserConsnet = (payload: UserConsentType) => ({
  type: SET_USER_CONSENT_DETAILS,
  payload,
});
export const setAllUserConsents = (payload: UserConsentType[]) => ({
  type: SET_ALL_USER_CONSENTS,
  payload,
});
