import languageUtil from 'src/util/languageUtil';

const lang = languageUtil.getLang();

const BASE = 'https://www.urpay.com.sa';
const BASE_SA = 'https://www.urpay.sa';

export const TermsAndConditions = {
  // Registration
  RegistrationTermsUrl:       `${BASE}/${lang}/app/tm/general`,
  RegistrationPrivacyUrl:     `${BASE}/${lang}/app/privacy`,

  // Consents
  ConsentsTermsUrl:           `${BASE}/${lang}/app/tm/general`,
  ConsentsPrivacyUrl:         `${BASE}/${lang}/app/privacy`,

  // Beneficiaries
  BeneficiariesTermsUrl:      `${BASE}/${lang}/app/tm/general`,

  // Musand
  MusandTermsUrl:             `${BASE}/${lang}/terms`,

  // Premium
  PremiumTermsUrl:            `${BASE}/${lang}/app/terms`,

  // Cards
  CardsTermsUrl:              `${BASE_SA}/${lang}/physical-cards-terms-conditions`,

  // International transfers
  GeneralTermsUrl:            `${BASE}/${lang}/app/tm/general`,
  WesternUnionTermsUrl:       `${BASE}/${lang}/app/tm/western`,
  MoneyGramTermsUrl:          `${BASE_SA}/${lang}/app/tm/moneygram`,
  H2HTermsUrl:                `${BASE_SA}/${lang}/app/tm/alrajhi`,
  TransFastTermsUrl:          `${BASE}/${lang}/terms`,
  RiaTermsUrl:                `${BASE}/${lang}/terms`,

  // Invite & Earn
  InviteAndEarnTermsUrl:      `${BASE}/${lang}/app/tm/general`,

  // Game Center
  GameCenterTermsUrl:         `${BASE}/${lang}/offers/6a044a4328885b0001ee33d7`,
};
