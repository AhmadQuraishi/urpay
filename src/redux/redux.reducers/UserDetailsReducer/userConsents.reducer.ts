import {
  SET_USER_CONSENT_DETAILS,
  SET_ALL_USER_CONSENTS,
} from 'urpay/redux/redux.actions';
import {UserConsentType} from 'urpay/redux/types';

const initialState: UserConsentType = {
  policyTitle: '',
  policyVersion: '',
  policyURL: '',
  policyId: '',
  purposeId: '',
  consentStatus: '',
  PolicyDate: '',
  PolicyExpiryDate: '',
  ConsentDate: '',
  ConsentExpiryDate: '',
};

const UserConsents = (state: UserConsentType[] = [], {type, payload}) => {
  switch (type) {
    // Set all consents at once
    case SET_ALL_USER_CONSENTS:
      return Array.isArray(payload) ? payload : [payload];

    // Update a single consent
    case SET_USER_CONSENT_DETAILS:
      return state.map((consent) =>
        consent.policyId === payload.policyId
          ? {...consent, ...payload}
          : consent,
      );

    default:
      return state;
  }
};

export default UserConsents;
