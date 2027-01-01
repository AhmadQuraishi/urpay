import {SET_IS_PRIVACY_CONSENT_GIVEN} from 'urpay/redux/redux.actions';

const IsPrivacyConsent = (state: boolean = true, {type, payload}) => {
  switch (type) {
    case SET_IS_PRIVACY_CONSENT_GIVEN:
      return payload;
    default:
      return state;
  }
};

export default IsPrivacyConsent;
