// Translation key mapping for consent policies
import { Util } from 'src/util';
import { LabelTranslationType } from 'src/v2/components/atoms/text';

export const CONSENT_LABELS: Record<
  string,
  {
    title: LabelTranslationType;
    rejectTitle: LabelTranslationType;
    rejectMessage: LabelTranslationType;
    index: number;
  }
> = {
  [Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS]: {
    title: { key: 'neopProfile.Consents.Label1' },
    rejectTitle: { key: 'neopProfile.TermsReject.Title' },
    rejectMessage: { key: 'neopProfile.TermsReject.Description' },
    index: 0,
  },
  [Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY]: {
    title: { key: 'neopProfile.Consents.Label3' },
    rejectTitle: { key: 'neopProfile.PolicyReject.Title' },
    rejectMessage: { key: 'neopProfile.PolicyReject.Description' },
    index: 1,
  },
  [Util.Constants.CONSENTS.POLICY.SMS_NOTIFICATIONS]: {
    title: { key: 'neopProfile.Consents.Label4' },
    rejectTitle: { key: 'neopProfile.PromoReject.Title' },
    rejectMessage: { key: 'neopProfile.PromoReject.Description' },
    index: 2,
  },
  [Util.Constants.CONSENTS.POLICY.PUSH_NOTIFICATIONS]: {
    title: { key: 'neopProfile.Consents.Label2' },
    rejectTitle: { key: 'neopProfile.PromoReject.Title' },
    rejectMessage: { key: 'neopProfile.PromoReject.Description' },
    index: 3,
  },
};
