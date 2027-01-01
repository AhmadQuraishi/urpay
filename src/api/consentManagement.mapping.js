// @flow
import {t} from 'i18next';
import {Util} from '../util';
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  RetrieveConsentsRequestType,
  RetrieveConsentsResType,
  CreateConsentsResType,
} from './consentManagement.types';

class ConsentManagementMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getPolicyTitle(policyId) {
    switch (policyId) {
      case Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY:
        return t('Consent.consentTitles.PrivacyPolicy');
      case Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS:
        return t('Consent.consentTitles.TermsAndConditions');
      case Util.Constants.CONSENTS.POLICY.SMS_NOTIFICATIONS:
        return t('Consent.consentTitles.SMSNotifications');
      case Util.Constants.CONSENTS.POLICY.PUSH_NOTIFICATIONS:
        return t('Consent.consentTitles.PushNotifications');
      default:
        return t('Consent.consentTitles.TermsAndConditions'); // Fallback
    }
  }

  inquireConsentsRes(
    res: APIResponseStructureType
  ): {body: RetrieveConsentsResType | null} & APIResponseType {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    const consents = !Array.isArray(body?.partyConsents)
      ? null
      : (body?.partyConsents).map((consent) => ({
          policyTitle: this.getPolicyTitle(consent?.policyId),
          policyVersion: consent?.policyVersion,
          policyURL: consent?.policyURL,
          policyId: consent?.policyId,
          purposeId: consent?.PolicyConsentView?.procPrpsId,
          consentStatus: consent?.isConsentGranted,
          PolicyDate: consent?.effectiveStartDate,
          PolicyExpiryDate: consent?.effectiveEndDate,
          ConsentDate: consent?.retentionStartDate,
          ConsentExpiryDate: consent?.retentionEndDate,
          channelType: consent.channelType,
          deconsentDate: consent.deconsentDate,
          entityId: consent.entityId,
          entityIdType: consent.entityIdType,
          partyId: consent.partyId,
          policyLongText: consent.policyLongText,
          policyShortText: consent.policyShortText,
        }));

    return {
      withError: false,
      body: {
        consents,
      },
    };
  }

  createConsumerConsentRes(
    res: APIResponseStructureType
  ): {body: CreateConsentsResType | null} & APIResponseType {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    const consentResponse = {
      consent: body?.consent || 'Failure',
    };

    return {
      withError: false,
      body: consentResponse,
    };
  }
}

export default ConsentManagementMapping;
